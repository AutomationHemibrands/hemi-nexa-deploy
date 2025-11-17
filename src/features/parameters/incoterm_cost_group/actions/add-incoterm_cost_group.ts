'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addIncotermCostGroupSchema } from './add-incoterm_cost_group-schema';
import db from '@/db';
import { incotermCostGroupTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { createIncotermCostGroupData } from '../lib/incoterm_cost_group-factory';
import { and, eq } from 'drizzle-orm';

export const addIncotermCostGroup = authActionClient
  .metadata({ actionName: 'addIncotermCostGroup' })
  .inputSchema(addIncotermCostGroupSchema)
  .action(async ({ parsedInput, ctx }) => {
    // 1. Validación de PK lógica: vendor + country + incoterm + cost_group
    const existing = await db
      .select({ id: incotermCostGroupTable.id })
      .from(incotermCostGroupTable)
      .where(
        and(
          eq(incotermCostGroupTable.vendor, parsedInput.vendor),
          eq(incotermCostGroupTable.country, parsedInput.country),
          eq(incotermCostGroupTable.incoterm, parsedInput.incoterm),
          eq(incotermCostGroupTable.cost_group, parsedInput.cost_group)
        )
      );

    if (existing.length > 0) {
      return {
        error:
          'An Incoterm Cost Group with the same vendor, country, incoterm and cost group already exists.'
      };
    }

    const incotermCostGroupData = createIncotermCostGroupData(
      parsedInput,
      ctx.session.user.id
    );

    await db.insert(incotermCostGroupTable).values(incotermCostGroupData);

    revalidatePath('/dashboard/parameters/incoterm_cost_group');

    return {
      message: 'Incoterm Cost Group added successfully.'
    };
  });
