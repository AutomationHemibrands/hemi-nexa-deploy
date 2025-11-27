'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateProductSchema } from './update-product-schema';
import db from '@/db';
import { productTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateProduct = authActionClient
  .metadata({ actionName: 'updateProduct' })
  .inputSchema(updateProductSchema)
  .action(async ({ parsedInput }) => {
    const now = new Date().toISOString();

    const { tech_sku_id, ...rest } = parsedInput;

    const updateData = {
      ...rest,
      updated_at: now
    };

    await db
      .update(productTable)
      .set(updateData)
      .where(eq(productTable.tech_sku_id, tech_sku_id));

    revalidatePath(`/dashboard/products_view/${tech_sku_id}`);

    return {
      message: 'Product updated successfully'
    };
  });
