'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addTariffHTSExceptionSchema } from './add-tariff-hts-exception-schema';
import db from '@/db';
import { tariffHTSExceptionsTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';
import { ValidationError } from '@/lib/errors';
import { revalidatePath } from 'next/cache';

export const addTariffHTSException = authActionClient
  .metadata({ actionName: 'addTariffHTSException' })
  .inputSchema(addTariffHTSExceptionSchema)
  .action(async ({ parsedInput, ctx }) => {
    const {
      hts_code,
      origin_country,
      destination_country,
      special_tariff_value,
      cost_group
    } = parsedInput;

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
        .from(tariffHTSExceptionsTable)
        .where(
          and(
            eq(tariffHTSExceptionsTable.hts_code, hts_code),
            eq(tariffHTSExceptionsTable.origin_country, origin_country),
            eq(
              tariffHTSExceptionsTable.destination_country,
              destination_country
            ),
            eq(tariffHTSExceptionsTable.end_date, '2100-01-01T00:00:00Z')
          )
        )
        .limit(1);

      const activeRecord = existing[0];

      if (activeRecord) {
        await tx
          .update(tariffHTSExceptionsTable)
          .set({
            end_date: yesterday.toISOString(),
            user: userEmail
          })
          .where(eq(tariffHTSExceptionsTable.id, activeRecord.id));

        await tx.insert(tariffHTSExceptionsTable).values({
          hts_code,
          origin_country,
          destination_country,
          special_tariff_value,
          cost_group,
          start_date: today.toISOString(),
          end_date: '2100-01-01T00:00:00Z',
          user: userEmail
        });
      } else {
        await tx.insert(tariffHTSExceptionsTable).values({
          hts_code,
          origin_country,
          destination_country,
          special_tariff_value,
          cost_group,
          start_date: today.toISOString(),
          end_date: '2100-01-01T00:00:00Z',
          user: userEmail
        });
      }
    });

    revalidatePath('/dashboard/parameters/tariff_hts_exceptions');

    return { message: 'HTS Exception added successfully' };
  });
