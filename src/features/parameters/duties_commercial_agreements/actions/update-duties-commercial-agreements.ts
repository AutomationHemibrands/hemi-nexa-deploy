'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateDutiesCommercialAgreementSchema } from './update-duties-commercial-agreements-schema';
import db from '@/db';
import { dutiesCommercialAgreementsTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateDutiesCommercialAgreement = authActionClient
  .metadata({ actionName: 'updateDutiesCommercialAgreement' })
  .inputSchema(updateDutiesCommercialAgreementSchema)
  .action(async ({ parsedInput }) => {
    const updateData: any = {
      cost_group: parsedInput.cost_group ?? null
    };

    await db
      .update(dutiesCommercialAgreementsTable)
      .set(updateData)
      .where(eq(dutiesCommercialAgreementsTable.id, parsedInput.id));

    revalidatePath('/dashboard/parameters/duties_commercial_agreements');

    return {
      message: 'Duties Commercial Agreement updated successfully'
    };
  });
