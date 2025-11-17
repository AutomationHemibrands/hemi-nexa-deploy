'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addPortCostSchema } from './add-port-cost-schema';
import db from '@/db';
import { portCostTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';
import { ValidationError } from '@/lib/errors';
import { revalidatePath } from 'next/cache';

export const addPortCost = authActionClient
  .metadata({ actionName: 'addPortCost' })
  .inputSchema(addPortCostSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { logistic_cost, value, cost_group } = parsedInput;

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
        .from(portCostTable)
        .where(
          and(
            eq(portCostTable.logistic_cost, logistic_cost),
            eq(portCostTable.end_date, '2100-01-01T00:00:00Z')
          )
        )
        .limit(1);

      const activeRecord = existing[0];

      if (activeRecord) {
        await tx
          .update(portCostTable)
          .set({
            end_date: yesterday.toISOString(),
            user: userEmail
          })
          .where(eq(portCostTable.id, activeRecord.id));

        await tx.insert(portCostTable).values({
          logistic_cost,
          value,
          cost_group,
          start_date: today.toISOString(),
          end_date: '2100-01-01T00:00:00Z',
          user: userEmail
        });
      } else {
        await tx.insert(portCostTable).values({
          logistic_cost,
          value,
          cost_group,
          start_date: today.toISOString(),
          end_date: '2100-01-01T00:00:00Z',
          user: userEmail
        });
      }
    });

    revalidatePath('/dashboard/parameters/port_cost');

    return { message: 'Port cost added successfully' };
  });
