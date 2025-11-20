'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updatePortCostSchema } from './update-port-cost-schema';
import db from '@/db';
import { portCostTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updatePortCost = authActionClient
  .metadata({ actionName: 'updatePortCost' })
  .inputSchema(updatePortCostSchema)
  .action(async ({ parsedInput }) => {
    const updateData: any = {
      logistic_cost: parsedInput.logistic_cost,
      value: parsedInput.value,
      cost_group: parsedInput.cost_group,
      user: parsedInput.user
    };

    await db
      .update(portCostTable)
      .set(updateData)
      .where(eq(portCostTable.id, parsedInput.id));

    revalidatePath('/dashboard/parameters/port_cost');

    return {
      message: 'Port Cost updated successfully'
    };
  });
