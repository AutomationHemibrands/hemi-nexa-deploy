'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateOceanFreightSchema } from './update-ocean-freight-schema';
import db from '@/db';
import { oceanFreightTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateOceanFreight = authActionClient
  .metadata({ actionName: 'updateOceanFreight' })
  .inputSchema(updateOceanFreightSchema)
  .action(async ({ parsedInput }) => {
    const updateData: any = {
      origin_port: parsedInput.origin_port,
      origin_country: parsedInput.origin_country,
      destination_port: parsedInput.destination_port,
      destination_country: parsedInput.destination_country,
      container_type: parsedInput.container_type,

      value: parsedInput.value,
      cost_group: parsedInput.cost_group
    };

    await db
      .update(oceanFreightTable)
      .set(updateData)
      .where(eq(oceanFreightTable.id, parsedInput.id));

    revalidatePath('/dashboard/parameters/ocean_freight');

    return {
      message: 'Ocean Freight updated successfully'
    };
  });
