'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateOtherParameterSchema } from './update-other_parameter-schema';
import db from '@/db';
import { otherParametersTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateOtherParameter = authActionClient
  .metadata({ actionName: 'updateOtherParameter' })
  .inputSchema(updateOtherParameterSchema)
  .action(async ({ parsedInput }) => {
    await db
      .update(otherParametersTable)
      .set({
        // no se puede modificar el pk parameter
        value: parsedInput.value,
        cost_group: parsedInput.cost_group
      })
      .where(eq(otherParametersTable.parameter, parsedInput.parameter));

    revalidatePath('/dashboard/parameters/other_parameter');

    return {
      message: 'Other Parameter updated successfully'
    };
  });
