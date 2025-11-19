'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateInlandParameterSchema } from './update-inland-parameter-schema';
import db from '@/db';
import { inlandParametersTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateInlandParameter = authActionClient
  .metadata({ actionName: 'updateInlandParameter' })
  .inputSchema(updateInlandParameterSchema)
  .action(async ({ parsedInput }) => {
    const { id, ...rest } = parsedInput;

    if (!id) {
      throw new Error('Missing inland parameter ID');
    }

    await db
      .update(inlandParametersTable)
      .set(rest)
      .where(eq(inlandParametersTable.id, id));

    revalidatePath('/dashboard/parameters/inland_parameter');

    return {
      message: 'Inland Parameter updated successfully',
      id: parsedInput.id
    };
  });
