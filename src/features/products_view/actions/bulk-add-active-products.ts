'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { bulkAddActiveProductsSchema } from './bulk-add-active-products-schema';
import db from '@/db';
import { productTable } from '@/db/schema';
import * as XLSX from 'xlsx';
import { revalidatePath } from 'next/cache';
import { createManyProductData, ProductInput } from '../lib/product-factory';
import { REQUIRED_FIELDS } from '@/lib/validations/product-required';
import { inArray } from 'drizzle-orm';
import { validateProduct } from '../lib/product-validations';

export const bulkAddActiveProducts = authActionClient
  .metadata({ actionName: 'bulkAddActiveProducts' })
  .inputSchema(bulkAddActiveProductsSchema)
  .action(async ({ parsedInput }) => {
    /* --------------------- CARGA DEL ARCHIVO --------------------- */
    const file = Array.isArray(parsedInput.excel)
      ? parsedInput.excel[0]
      : parsedInput.excel;

    if (!file) {
      throw new Error('No excel file was received.');
    }

    const arrayBuffer = await file.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });

    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const data: ProductInput[] = XLSX.utils.sheet_to_json(worksheet);

    const rows = XLSX.utils.sheet_to_json<string[]>(worksheet, { header: 1 });
    const headerRow = rows[0].map((h) => String(h).trim());

    const requiredColumns = REQUIRED_FIELDS.ACTIVE;

    /* --------------------- VALIDACIÓN DE HEADERS --------------------- */
    const missingColumns = requiredColumns.filter(
      (col) => !headerRow.includes(col)
    );

    if (missingColumns.length > 0) {
      return {
        success: false,
        message: 'Missing required columns.',
        errors: [
          `The following columns are missing: ${missingColumns.join(', ')}`
        ]
      };
    }

    /* --------------------- INICIO ACUMULADOR DE ERRORES --------------------- */
    let allErrors: string[] = [];

    /* --------------------- VALIDACIONES DE HEMICODE (EXCEL) --------------------- */
    const hemicodesFromFile = data
      .map((product) => product.hemicode)
      .filter(
        (hemicode): hemicode is string =>
          typeof hemicode === 'string' && hemicode.trim() !== ''
      );

    if (hemicodesFromFile.length === 0) {
      allErrors.push("Couldn't find any valid hemicodes.");
    }

    // Repetidos dentro del Excel
    const uniqueHemicodes = new Set<string>();
    const duplicateHemicodes: string[] = [];

    for (const code of hemicodesFromFile) {
      if (uniqueHemicodes.has(code)) {
        if (!duplicateHemicodes.includes(code)) {
          duplicateHemicodes.push(code);
        }
      } else {
        uniqueHemicodes.add(code);
      }
    }

    if (duplicateHemicodes.length > 0) {
      allErrors.push(
        `The following hemicodes are repeated inside the file: ${duplicateHemicodes.join(', ')}`
      );
    }

    /* --------------------- VALIDACIÓN HEMICODE (DB) --------------------- */
    if (uniqueHemicodes.size > 0) {
      const hemicodesToValidate = Array.from(uniqueHemicodes);

      const existingProducts = await db
        .select({
          hemicode: productTable.hemicode
        })
        .from(productTable)
        .where(inArray(productTable.hemicode, hemicodesToValidate));

      if (existingProducts.length > 0) {
        const existingHemicodes = existingProducts.map((p) => p.hemicode);
        allErrors.push(
          `The following hemicodes already exist in the database: ${existingHemicodes.join(', ')}`
        );
      }
    }

    /* --------------------- VALIDACIÓN FILA POR FILA --------------------- */
    data.forEach((product, index) => {
      const rowErrors = validateProduct(product, index);
      if (rowErrors.length > 0) {
        allErrors.push(...rowErrors);
      }
    });

    /* --------------------- SI HUBO ERRORES -> CORTA SIN INSERTAR --------------------- */
    if (allErrors.length > 0) {
      return {
        success: false,
        message: 'Errors found in the Excel file.',
        errors: allErrors
      };
    }

    /* --------------------- SI TODO OK -> INSERTAR --------------------- */
    const productsToInsert = createManyProductData(data);

    const result = await db
      .insert(productTable)
      .values(productsToInsert)
      .returning();

    revalidatePath('/dashboard/products_view');

    return {
      success: true,
      message: `${result.length} products added successfully!`,
      errors: []
    };
  });
