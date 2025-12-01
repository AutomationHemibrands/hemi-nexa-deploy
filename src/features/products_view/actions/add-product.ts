'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addProductSchema } from './add-product-schema';
import db from '@/db';
import { productTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';

export const addProduct = authActionClient
  .metadata({ actionName: 'createProduct' })
  .inputSchema(addProductSchema)
  .action(async ({ parsedInput }) => {
    // Desestructurar la entrada para separar la imagen (que no va a la DB)
    const { /* image, */ ...productDataInput } = parsedInput;

    // Aquí podrías agregar lógica para subir la imagen y obtener su URL,
    // pero por ahora solo se ignora o se almacena de forma independiente.

    // El objeto productDataInput ya tiene todos los campos de la tabla (menos la PK),
    // y los campos opcionales serán 'undefined' si no se rellenaron en el formulario,
    // lo cual Drizzle puede manejar correctamente para columnas anulables (nullable).

    const [newProduct] = await db
      .insert(productTable)
      .values({
        ...productDataInput
        // Puedes agregar campos automáticos aquí, aunque el esquema Drizzle ya maneja defaults
        // Por ejemplo, si quieres agregar un ID de usuario creador:
        // created_by_user_id: ctx.session.user.id,
      })
      .returning({
        id: productTable.tech_sku_id,
        hemicode: productTable.hemicode
      });

    revalidatePath(`/dashboard/products_view/${newProduct.id}`);

    return {
      message: 'Product created successfully',
      newProductId: newProduct.id,
      newProductHemicode: newProduct.hemicode
    };
  });
