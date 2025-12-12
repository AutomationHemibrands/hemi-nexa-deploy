'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { bulkDeactivationExcelSchema } from './bulk-deactivation-excel-schema';
import db from '@/db';
import { productTable } from '@/db/schema';
import * as XLSX from 'xlsx';
import { inArray, and, eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const bulkDeactivationExcel = authActionClient
  .metadata({ actionName: 'bulkDeactivateProducts' })
  .inputSchema(bulkDeactivationExcelSchema)
  .action(async ({ parsedInput }) => {
    const file = Array.isArray(parsedInput.excel)
      ? parsedInput.excel[0]
      : parsedInput.excel;

    if (!file) {
      return {
        success: false,
        message: 'No Excel file received.',
        errors: ['No Excel file was provided.']
      };
    }

    // ---------- LECTURA DEL ARCHIVO ----------
    const arrayBuffer = await file.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });

    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json<Record<string, any>>(worksheet);

    const rows = XLSX.utils.sheet_to_json<string[]>(worksheet, { header: 1 });
    const headerRow = rows[0].map((h) => String(h).trim());

    // Solo importa hemicode + status
    const requiredColumns = ['hemicode'];

    const missing = requiredColumns.filter((col) => !headerRow.includes(col));
    if (missing.length > 0) {
      return {
        success: false,
        message: 'Missing required columns.',
        errors: [
          `The following required columns are missing: ${missing.join(', ')}`
        ]
      };
    }

    // ---------- VALIDACIONES ----------
    const errors: string[] = [];
    const hemicodes: string[] = [];

    for (let i = 0; i < data.length; i++) {
      const row = data[i];
      const rowIndex = i + 2; // Excel rows start at 2

      const hemicode = String(row.hemicode || '').trim();

      // Hemicode vacío
      if (!hemicode) {
        errors.push(`[Row ${rowIndex}] hemicode cannot be empty.`);
        continue;
      }
      hemicodes.push(hemicode);
    }

    const duplicates = hemicodes.filter((h, i) => hemicodes.indexOf(h) !== i);

    if (duplicates.length > 0) {
      const seen: Record<string, boolean> = {};
      const uniqueDuplicates = duplicates.filter((h) => {
        if (seen[h]) return false;
        seen[h] = true;
        return true;
      });

      errors.push(
        `The following hemicodes are duplicated inside the Excel: ${uniqueDuplicates.join(', ')}`
      );
    }

    // Si hay errores hasta acá → cortar
    if (errors.length > 0) {
      return {
        success: false,
        message: 'Errors found in the Excel file.',
        errors
      };
    }

    // ---------- VALIDAR QUE EXISTEN EN DB ----------
    const existing = await db
      .select({ hemicode: productTable.hemicode })
      .from(productTable)
      .where(inArray(productTable.hemicode, hemicodes));

    const existingHemicodes = existing.map((e) => e.hemicode);
    const missingInDb = hemicodes.filter((h) => !existingHemicodes.includes(h));

    if (missingInDb.length > 0) {
      return {
        success: false,
        message: 'Some hemicodes do not exist in the database.',
        errors: [`Hemicodes not found in DB: ${missingInDb.join(', ')}`]
      };
    }

    const inactiveProducts = await db
      .select({ hemicode: productTable.hemicode })
      .from(productTable)
      .where(
        and(
          inArray(productTable.hemicode, hemicodes),
          eq(productTable.status, 'INACTIVE')
        )
      );

    if (inactiveProducts.length > 0) {
      const inactiveHemicodes = inactiveProducts.map((p) => p.hemicode);

      return {
        success: false,
        message: 'Some products are already inactive.',
        errors: [
          `The following hemicodes are already INACTIVE: ${inactiveHemicodes.join(', ')}`
        ]
      };
    }

    // ---------- TRANSACCIÓN ----------
    await db.transaction(async (tx) => {
      await tx
        .update(productTable)
        .set({ status: 'INACTIVE' })
        .where(inArray(productTable.hemicode, hemicodes));
    });

    // These are the scripts that perform product calculations that are directly related to the Product Table.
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

    revalidatePath('/dashboard/edit/status/deactivate');

    return {
      success: true,
      message: `${hemicodes.length} products successfully deactivated!`,
      errors: []
    };
  });
