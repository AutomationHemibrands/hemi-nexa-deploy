'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addProductsViewSchema } from './add-products-view-schema';
import db from '@/db';
import { productViewTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { createProductData, ProductViewInput } from '../lib/product-factory';

export const addProductsView = authActionClient
  .metadata({ actionName: 'addProduct' })
  .inputSchema(addProductsViewSchema)
  .action(async ({ parsedInput /* ctx */ }) => {
    /* const userId = ctx.session.user.id; */

    const inputData = parsedInput as unknown as ProductViewInput;

    const productData = createProductData(inputData);

    await db.insert(productViewTable).values(productData);

    revalidatePath('/dashboard/products_view');

    return {
      message: 'Add product successful'
    };
  });
