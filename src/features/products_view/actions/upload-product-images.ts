'use server';

import { z } from 'zod';
import { getContainerClient } from '@/lib/azure/azure-storage';
import { findCorrectVendorFolder } from '@/lib/azure/azure-helpers';
import { db } from '@/db';
import { productPicturesTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { eq } from 'drizzle-orm';

const BASE_PATH = 'techfiles/APP/SKU_images';
const SUB_FOLDER = 'app_pictures';

export async function uploadProductImages(
  formData: FormData,
  productInfo: { techSkuId: number; vendor: string; hemicode: string }
) {
  try {
    const newFiles = formData.getAll('new_images') as File[];
    const keptPaths = formData.getAll('kept_paths') as string[];
    const containerClient = getContainerClient();

    // Normalizamos el nombre de vendor para asignar bien a la carpeta de azure
    const realVendorFolder = await findCorrectVendorFolder(productInfo.vendor);

    // Get de la tabla de imagenes
    const currentDbImages = await db
      .select()
      .from(productPicturesTable)
      .where(eq(productPicturesTable.tech_sku_id, productInfo.techSkuId));

    // eliminamos de azure todas las imagenes
    for (const dbImg of currentDbImages) {
      if (!keptPaths.includes(dbImg.image_path)) {
        const blockBlobClient = containerClient.getBlockBlobClient(
          dbImg.image_path
        );
        await blockBlobClient.deleteIfExists();
      }
    }

    // eliminamos de la DB los registros para las imagenes
    await db
      .delete(productPicturesTable)
      .where(eq(productPicturesTable.tech_sku_id, productInfo.techSkuId));

    let currentIndex = 0;

    // reconstruimos en ambos lados
    for (const oldPath of keptPaths) {
      const extension = oldPath.split('.').pop() || 'jpg';
      const nameSuffix = currentIndex === 0 ? '' : `__${currentIndex}`;

      const newName = `${BASE_PATH}/${realVendorFolder}/${SUB_FOLDER}/${productInfo.hemicode}${nameSuffix}.${extension}`;

      // Si el nombre u orden cambia, lo modificamos
      if (oldPath !== newName) {
        const sourceBlob = containerClient.getBlockBlobClient(oldPath);
        const destBlob = containerClient.getBlockBlobClient(newName);

        // Copia interna en Azure
        await destBlob.beginCopyFromURL(sourceBlob.url);
        await sourceBlob.deleteIfExists();
      }

      await db.insert(productPicturesTable).values({
        tech_sku_id: productInfo.techSkuId,
        image_path: newName,
        image_order: currentIndex + 1
      });
      currentIndex++;
    }

    // procesamos todas las imagenes nuevas
    for (const file of newFiles) {
      if (file.size === 0) continue;

      const extension = file.type.split('/')[1] || 'jpg';
      const nameSuffix = currentIndex === 0 ? '' : `__${currentIndex}`;
      const blobName = `${BASE_PATH}/${realVendorFolder}/${SUB_FOLDER}/${productInfo.hemicode}${nameSuffix}.${extension}`;

      const buffer = Buffer.from(await file.arrayBuffer());
      const blockBlobClient = containerClient.getBlockBlobClient(blobName);

      await blockBlobClient.uploadData(buffer, {
        blobHTTPHeaders: { blobContentType: file.type }
      });

      await db.insert(productPicturesTable).values({
        tech_sku_id: productInfo.techSkuId,
        image_path: blobName,
        image_order: currentIndex + 1
      });
      currentIndex++;
    }

    revalidatePath(`/dashboard/products_view/${productInfo.techSkuId}`);
    return { success: true };
  } catch (error) {
    console.error('Sync Error:', error);
    return {
      success: false,
      error: 'Error al actualizar las imágenes del producto'
    };
  }
}
