'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateIncotermCostGroupSchema } from './update-incoterm_cost_group-schema';
import db from '@/db';
import { incotermCostGroupTable } from '@/db/schema';
import { and, eq, ne } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const updateIncotermCostGroup = authActionClient
  .metadata({ actionName: 'updateIncotermCostGroup' })
  .inputSchema(updateIncotermCostGroupSchema)
  .action(async ({ parsedInput }) => {
    const existing = await db
      .select({ id: incotermCostGroupTable.id })
      .from(incotermCostGroupTable)
      .where(
        and(
          eq(incotermCostGroupTable.cost_group, parsedInput.cost_group),
          eq(incotermCostGroupTable.vendor, parsedInput.vendor),
          eq(incotermCostGroupTable.country, parsedInput.country),
          eq(incotermCostGroupTable.incoterm, parsedInput.incoterm),
          ne(incotermCostGroupTable.id, parsedInput.id)
        )
      );

    if (existing.length > 0) {
      return {
        error:
          'Another Incoterm Cost Group with the same cost group, vendor, country and incoterm already exists.'
      };
    }

    await db
      .update(incotermCostGroupTable)
      .set({
        cost_group: parsedInput.cost_group,
        vendor: parsedInput.vendor,
        country: parsedInput.country,
        incoterm: parsedInput.incoterm
      })
      .where(eq(incotermCostGroupTable.id, parsedInput.id));

    revalidatePath('/dashboard/parameters/incoterm_cost_group');

    return {
      message: 'Incoterm Cost Group updated successfully'
    };
  });
