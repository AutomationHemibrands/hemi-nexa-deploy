'use server';

import { z } from 'zod';
import { getContainerClient } from '@/lib/azure-storage';
import { db } from '@/db';
import { productPicturesTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { eq } from 'drizzle-orm';

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp'
];

// opcional porque contempla solo borrado
const syncSchema = z.object({
  new_images: z
    .array(z.instanceof(File))
    .max(5, 'Maximum 5 images allowed')
    .optional()
});

const BASE_PATH = 'techfiles/APP/SKU_images';
const SUB_FOLDER = 'app_pictures';

export async function uploadProductImages(
  formData: FormData,
  productInfo: { techSkuId: number; vendor: string; hemicode: string }
) {
  try {
    const newFiles = formData.getAll('new_images') as File[];
    const keptPaths = formData.getAll('kept_paths') as string[];

    // get images
    const currentDbImages = await db
      .select()
      .from(productPicturesTable)
      .where(eq(productPicturesTable.tech_sku_id, productInfo.techSkuId));

    const containerClient = getContainerClient();

    // borra aquellas que el usuario sacó
    for (const dbImg of currentDbImages) {
      if (!keptPaths.includes(dbImg.image_path)) {
        const blockBlobClient = containerClient.getBlockBlobClient(
          dbImg.image_path
        );
        await blockBlobClient.deleteIfExists();
      }
    }

    // limpia la DB para un producto y reconstruye el orden de las imgs
    await db
      .delete(productPicturesTable)
      .where(eq(productPicturesTable.tech_sku_id, productInfo.techSkuId));

    // re ordenamiento
    let currentIndex = 0;

    // Procesar imágenes existentes que se conservan
    for (const oldPath of keptPaths) {
      const extension = oldPath.split('.').pop() || 'jpg';
      const nameSuffix = currentIndex === 0 ? '' : `__${currentIndex}`;
      const newName = `${BASE_PATH}/${productInfo.vendor}/${SUB_FOLDER}/${productInfo.hemicode}${nameSuffix}.${extension}`;

      // Si el nombre debe cambiar para mantener la secuencia (ej: la que era __2 ahora es __1)
      if (oldPath !== newName) {
        const sourceBlob = containerClient.getBlockBlobClient(oldPath);
        const destBlob = containerClient.getBlockBlobClient(newName);
        // Azure permite copiar un blob sobre otro internamente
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

    // Procesar imágenes nuevas
    for (const file of newFiles) {
      if (file.size === 0) continue; // Evitar archivos vacíos

      const extension = file.type.split('/')[1] || 'jpg';
      const nameSuffix = currentIndex === 0 ? '' : `__${currentIndex}`;
      const blobName = `${BASE_PATH}/${productInfo.vendor}/${SUB_FOLDER}/${productInfo.hemicode}${nameSuffix}.${extension}`;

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
    return { success: false, error: 'Error updating images' };
  }
}
