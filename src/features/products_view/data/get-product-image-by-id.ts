'use server';

import db from '@/db';
import { productPicturesTable } from '@/db/schema';
import {
  getProductImagesBySkuIdSchema,
  GetProductImagesBySkuIdSchema
} from './get-product-image-by-id-schema';
import { ValidationError } from '@/lib/errors';
import { eq, asc } from 'drizzle-orm';
import { generateReadOnlySasUrl } from '@/lib//azure/azure-storage';

export type FullImageUrl = string;

export async function getProductImagesBySkuId(
  input: GetProductImagesBySkuIdSchema
): Promise<FullImageUrl[]> {
  const result = getProductImagesBySkuIdSchema.safeParse(input);

  if (!result.success) {
    throw new ValidationError(JSON.stringify(result.error));
  }

  const { tech_sku_id } = result.data;

  try {
    const pictures = await db
      .select({ imagePath: productPicturesTable.image_path })
      .from(productPicturesTable)
      .where(eq(productPicturesTable.tech_sku_id, tech_sku_id))
      .orderBy(asc(productPicturesTable.image_order));

    const fullImageUrls = await Promise.all(
      pictures.map(async (picture) => {
        // 1. Limpiamos tokens viejos
        let cleanPath = picture.imagePath.split('?')[0];

        // 2. CORRECCIÓN CRÍTICA: Asegurar el prefijo techfiles/APP/
        // Si el path guardado empieza directamente con "SKU_images", le falta la raíz
        if (cleanPath.startsWith('SKU_images')) {
          cleanPath = `techfiles/APP/${cleanPath}`;
        }

        try {
          // 3. Generar SAS con el path completo corregido
          return await generateReadOnlySasUrl(cleanPath);
        } catch (sasError) {
          console.error(`Error generating SAS for ${cleanPath}:`, sasError);
          return 'https://placehold.co/600x450?text=Error+Path';
        }
      })
    );

    return fullImageUrls;
  } catch (error) {
    console.error('General error in server action:', error);
    throw new Error("Couldn't get the product images.");
  }
}
