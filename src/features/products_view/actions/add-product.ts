'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addProductSchema } from './add-product-schema';
import db from '@/db';
import { productTable, productHistoricCostsTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { eq } from 'drizzle-orm';
import { COST_MAP } from '@/constants/data';
import { getVendorPrefix } from '../data/get-vendor-prefix';

export const addProduct = authActionClient
  .metadata({ actionName: 'createProduct' })
  .inputSchema(addProductSchema)
  .action(async ({ parsedInput }) => {
    // EXTRAEMOS commentaries para que NO vayan al productTable
    const {
      fob_commentary,
      exw_commentary,
      cnf_commentary,
      ddp_commentary,
      cnf_diff_commentary,
      ...productDataInput
    } = parsedInput;

    // Validar hemicode repetido
    if (parsedInput.hemicode) {
      const repeatedProduct = await db
        .select()
        .from(productTable)
        .where(eq(productTable.hemicode, parsedInput.hemicode))
        .limit(1);

      if (repeatedProduct.length > 0) {
        throw new Error(
          `Product with this hemicode already exists: ${parsedInput.hemicode}`
        );
      }
    }

    // Insert del producto
    const [newProduct] = await db
      .insert(productTable)
      .values(productDataInput)
      .returning({
        id: productTable.tech_sku_id,
        hemicode: productTable.hemicode,
        status: productTable.status,
        vendor: productTable.vendor
      });

    const techSkuId = newProduct.id;
    let finalHemicode = newProduct.hemicode;

    //If the product is a project without hemicode, assign one by default
    if (newProduct.status === 'PROJECT' && !finalHemicode) {
      let vendorPrefix = await getVendorPrefix(newProduct.vendor);
      if (!vendorPrefix) {
        vendorPrefix = 'AUX';
      }
      finalHemicode = `PROJ-${vendorPrefix}-${techSkuId}`;
      await db
        .update(productTable)
        .set({ hemicode: finalHemicode })
        .where(eq(productTable.tech_sku_id, techSkuId));
    }

    if (newProduct.status === 'GS' && !finalHemicode) {
      let vendorPrefix = await getVendorPrefix(newProduct.vendor);

      if (!vendorPrefix) {
        vendorPrefix = 'AUX';
      }

      finalHemicode = `GS-${vendorPrefix}-${techSkuId}`;

      await db
        .update(productTable)
        .set({ hemicode: finalHemicode })
        .where(eq(productTable.tech_sku_id, techSkuId));
    }

    const now = new Date();
    const endOfTimes = new Date('2100-01-01T00:00:00.000Z');

    const commentaryMap = {
      fob_commentary,
      exw_commentary,
      cnf_commentary,
      ddp_commentary,
      cnf_diff_commentary
    };

    const historicCostValues = [];

    for (const field of Object.keys(COST_MAP) as Array<keyof typeof COST_MAP>) {
      const costValue = parsedInput[field];

      if (costValue != null) {
        const { incoterm, commentary } = COST_MAP[field];

        historicCostValues.push({
          tech_sku_id: techSkuId,
          start_date: now,
          end_date: endOfTimes,
          cost: costValue,
          cost_update_commentary: commentaryMap[commentary] ?? 'No commentary',
          import_incoterm: incoterm
        });
      }
    }

    if (historicCostValues.length > 0) {
      await db.insert(productHistoricCostsTable).values(historicCostValues);
    }

    //These are the scripts that perform product calculations that are directly related to the Product Table.
    import('@/lib/db/run-sql-file').then(async ({ runSqlFile }) => {
      try {
        await runSqlFile(
          'src/sql/Truncated Scripts/3_current_incoterm_value_truncate.sql'
        );
        await runSqlFile('src/sql/Truncated Scripts/4_hts_truncate.sql');
        await runSqlFile('src/sql/Truncated Scripts/6_tariffs_truncate.sql');
        await runSqlFile(
          'src/sql/Truncated Scripts/7_duties_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/8_tariff_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/9_carton_dims_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/10_optimal_cartons_per_pallet_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/11_40HC_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/12_45HC_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/13_40STD_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/14_20STD_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/15_53FT_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/17_ground_logistic_per_container_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/18_ocean_logistic_per_container_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/19_final_logistic_costs_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/20_final_landed_costs_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/21_kits_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/22_comission_calculations_truncate.sql'
        );
        await runSqlFile('src/sql/postgress_public/2_products_postgres.sql');
        await runSqlFile('src/sql/postgress_public/3_kits_postgres.sql');
      } catch (err) {
        throw new Error('SQL execution failed');
      }
    });

    revalidatePath(`/dashboard/products_view/${techSkuId}`);

    return {
      message: 'Product created successfully',
      newProductId: newProduct.id,
      newProductHemicode: newProduct.hemicode,
      historicCostsInserted: historicCostValues.length
    };
  });
