'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addDutiesCommercialAgreementSchema } from './add-duties-commercial-agreements-schema';
import db from '@/db';
import { dutiesCommercialAgreementsTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';
import { ValidationError } from '@/lib/errors';
import { revalidatePath } from 'next/cache';
import { END_OF_TIME } from '@/constants/data'; // '2100-01-01T00:00:00.000Z'

export const addDutiesCommercialAgreement = authActionClient
  .metadata({ actionName: 'addDutiesCommercialAgreement' })
  .inputSchema(addDutiesCommercialAgreementSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { origin_country, destination_country, raw_material, cost_group } =
      parsedInput;

    const userEmail = ctx.session?.user?.email;
    if (!userEmail) {
      throw new ValidationError('User not authenticated');
    }

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    await db.transaction(async (tx) => {
      const existing = await tx
        .select()
        .from(dutiesCommercialAgreementsTable)
        .where(
          and(
            eq(dutiesCommercialAgreementsTable.origin_country, origin_country),
            eq(
              dutiesCommercialAgreementsTable.destination_country,
              destination_country
            ),
            eq(dutiesCommercialAgreementsTable.raw_material, raw_material),
            eq(dutiesCommercialAgreementsTable.end_date, END_OF_TIME)
          )
        )
        .limit(1);

      const activeRecord = existing[0];

      if (activeRecord) {
        await tx
          .update(dutiesCommercialAgreementsTable)
          .set({
            end_date: yesterday.toISOString(),
            user: userEmail
          })
          .where(eq(dutiesCommercialAgreementsTable.id, activeRecord.id));
      }

      await tx.insert(dutiesCommercialAgreementsTable).values({
        origin_country,
        destination_country,
        raw_material,
        cost_group,
        start_date: today.toISOString(),
        end_date: '2100-01-01T00:00:00Z',
        user: userEmail
      });
    });

    revalidatePath('/dashboard/parameters/duties_commercial_agreements');

    return { message: 'Duties Commercial Agreement updated successfully' };
  });
