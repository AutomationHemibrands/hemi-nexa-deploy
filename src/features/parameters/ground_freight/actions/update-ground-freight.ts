'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateGroundFreightSchema } from './update-ground-freight-schema';
import db from '@/db';
import { groundFreightTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateGroundFreight = authActionClient
  .metadata({ actionName: 'updateGroundFreight' })
  .inputSchema(updateGroundFreightSchema)
  .action(async ({ parsedInput }) => {
    const updateData: any = {
      vendor: parsedInput.vendor,
      factory_name: parsedInput.factory_name,
      origin_country: parsedInput.origin_country,
      destination_country: parsedInput.destination_country,
      destination_warehouse: parsedInput.destination_warehouse,
      container_type: parsedInput.container_type,

      cost_detail: parsedInput.cost_detail,
      value: parsedInput.value,
      cost_group: parsedInput.cost_group
    };

    await db
      .update(groundFreightTable)
      .set(updateData)
      .where(eq(groundFreightTable.id, parsedInput.id));

    revalidatePath('/dashboard/parameters/ground_freight');

    return {
      message: 'Ground Freight updated successfully'
    };
  });
