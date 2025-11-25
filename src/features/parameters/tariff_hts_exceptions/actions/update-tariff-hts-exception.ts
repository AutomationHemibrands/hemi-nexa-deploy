'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateTariffHTSExceptionSchema } from './update-tariff-hts-exception-schema';
import db from '@/db';
import { tariffHTSExceptionsTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateTariffHTSException = authActionClient
  .metadata({ actionName: 'updateTariffHTSException' })
  .inputSchema(updateTariffHTSExceptionSchema)
  .action(async ({ parsedInput }) => {
    const updateData: any = {
      special_tariff_value: parsedInput.special_tariff_value,
      cost_group: parsedInput.cost_group,
      user: parsedInput.user
    };

    await db
      .update(tariffHTSExceptionsTable)
      .set(updateData)
      .where(eq(tariffHTSExceptionsTable.id, parsedInput.id));

    revalidatePath('/dashboard/parameters/tariff_hts_exceptions');

    return {
      message: 'Tariff HTS Exception updated successfully'
    };
  });
