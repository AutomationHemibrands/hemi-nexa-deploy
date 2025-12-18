'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { bulkDeactivateStatusSchema } from './bulk-deactivate-status-schema';
import db from '@/db';
import { productTable } from '@/db/schema';
import { inArray } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const bulkDeactivateStatus = authActionClient
  .metadata({ actionName: 'bulkDeactivateStatus' })
  .inputSchema(bulkDeactivateStatusSchema)
  .action(async ({ parsedInput }) => {
    await db
      .update(productTable)
      .set({
        status: parsedInput.status
      })
      .where(inArray(productTable.tech_sku_id, parsedInput.tech_sku_id));

    //These are the scripts that perform product calculations that are directly related to the HTS Codes.
    import('@/lib/db/run-sql-file').then(async ({ runSqlFile }) => {
      try {
        await runSqlFile('src/sql/Truncated Scripts/4_hts_truncate.sql');
        await runSqlFile(
          'src/sql/Truncated Scripts/7_duties_calculations_truncate.sql'
        );
        await runSqlFile(
          'src/sql/Truncated Scripts/8_tariff_calculations_truncate.sql'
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
        console.error('SQL execution failed:', err);
      }
    });

    revalidatePath('/dashboard/edit/status/deactivate');

    return {
      message: `Deactivated ${parsedInput.tech_sku_id.length} products`
    };
  });
