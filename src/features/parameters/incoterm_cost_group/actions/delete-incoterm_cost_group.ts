'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { deleteIncotermCostGroupSchema } from './delete-incoterm_cost_group-schema';
import db from '@/db';
import { incotermCostGroupTable } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { ValidationError } from '@/lib/errors';

export const deleteIncotermCostGroup = authActionClient
  .metadata({ actionName: 'delete Incoterm Cost Group' })
  .inputSchema(deleteIncotermCostGroupSchema)
  .action(async ({ parsedInput, ctx }) => {
    const result = await db
      .delete(incotermCostGroupTable)
      .where(and(eq(incotermCostGroupTable.id, parsedInput.id)));

    if (result.rowCount == 0) {
      throw new ValidationError('Incoterm Cost Group was not deleted');
    }

    revalidatePath('/dashboard/parameters/incoterm_cost_group');

    return {
      message: 'Delete Incoterm Cost Group successful'
    };
  });
