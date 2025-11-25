'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { bulkAddProductsViewSchema } from './bulk-add-products-view-schema';
import db from '@/db';
import { productViewTable } from '@/db/schema';
import * as XLSX from 'xlsx';
import { sql } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import {
  createManyProductData,
  ProductViewInput
} from '../lib/product-factory';

export const bulkAddProducts = authActionClient
  .metadata({ actionName: 'bulkAddProducts' })
  .inputSchema(bulkAddProductsViewSchema)
  .action(async ({ parsedInput /* ctx */ }) => {
    const file = Array.isArray(parsedInput.excel)
      ? parsedInput.excel[0]
      : parsedInput.excel;
    if (!file) {
      throw new Error('No se recibió ningún archivo Excel.');
    }
    const arrayBuffer = await file.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });

    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data: ProductViewInput[] = XLSX.utils.sheet_to_json(worksheet);

    /* ADAPTAR A COLS REALES */
    const requiredColumns = ['name', 'category', 'price', 'description'];
    const firstRow = data[0];
    const missingColumns = requiredColumns.filter((col) => !(col in firstRow));

    if (missingColumns.length > 0) {
      throw new Error(
        `Faltan las siguientes columnas en el Excel: ${missingColumns.join(', ')}`
      );
    }

    const productsToInsert = createManyProductData(
      data /* ctx.session.user.id */
    );

    /* REVISAR ESTAS PROPS TMB */
    const result = await db
      .insert(productViewTable)
      .values(productsToInsert)
      .onConflictDoUpdate({
        target: [productViewTable.hts_code], // removí el user_id..
        set: {
          category: sql`excluded.category`,
          hts_code: sql`excluded.hts_code`,
          description: sql`excluded.description`,
          image_path: sql`excluded.photo_url`
        }
      })
      .returning();

    revalidatePath('/dashboard/product');

    return {
      message: `${result.length} producto(s) agregados exitosamente`
    };
  });
