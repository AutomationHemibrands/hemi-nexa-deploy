'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addOtherParameterSchema } from './add-other_parameter-schema';
import db from '@/db';
import { otherParametersTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { createOtherParameterData } from '../lib/other_parameter-factory';

export const addOtherParameter = authActionClient
  .metadata({ actionName: 'addOtherParameter' })
  .inputSchema(addOtherParameterSchema)
  .action(async ({ parsedInput, ctx }) => {
    const otherParameterData = createOtherParameterData(parsedInput);

    await db.insert(otherParametersTable).values(otherParameterData);

    revalidatePath('/dashboard/parameters/other_parameters');

    return {
      message: 'Other Parameter Code added successfully.'
    };
  });
