'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addProductSchema } from './add-product-schema';
import db from '@/db';
import { productTable, productHistoricCostsTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { eq } from 'drizzle-orm';
import { COST_MAP } from '@/constants/data';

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
        hemicode: productTable.hemicode
      });

    const techSkuId = newProduct.id;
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
          cost_update_commentary: commentaryMap[commentary] ?? 'Sin comentario',
          import_incoterm: incoterm
        });
      }
    }

    if (historicCostValues.length > 0) {
      await db.insert(productHistoricCostsTable).values(historicCostValues);
    }

    revalidatePath(`/dashboard/products_view/${techSkuId}`);

    return {
      message: 'Product created successfully',
      newProductId: newProduct.id,
      newProductHemicode: newProduct.hemicode,
      historicCostsInserted: historicCostValues.length
    };
  });
