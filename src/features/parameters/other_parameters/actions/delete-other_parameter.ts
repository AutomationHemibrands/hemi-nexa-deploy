'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { deleteOtherParameterSchema } from './delete-other_parameter-schema';
import db from '@/db';
import { otherParametersTable } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { ValidationError } from '@/lib/errors';

export const deleteOtherParameter = authActionClient
  .metadata({ actionName: 'deleteOtherParameter' })
  .inputSchema(deleteOtherParameterSchema)
  .action(async ({ parsedInput, ctx }) => {
    const result = await db
      .delete(otherParametersTable)
      .where(and(eq(otherParametersTable.parameter, parsedInput.parameter)));

    if (result.rowCount == 0) {
      throw new ValidationError('Other Parameter was not deleted');
    }

    revalidatePath('/dashboard/parameters/other_parameter');

    return {
      message: 'Delete Other Parameter successful'
    };
  });
