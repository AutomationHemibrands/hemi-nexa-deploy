'use server';

import db from '@/db';
import { OceanFreight, oceanFreightTable } from '@/db/schema';
import { count } from 'drizzle-orm';

export async function getOceanFreights(): Promise<{
  ocean_freights: OceanFreight[];
  totalCount: number;
}> {
  const allOceanFreights = await db.select().from(oceanFreightTable);

  const [{ count: totalCount }] = await db
    .select({ count: count() })
    .from(oceanFreightTable);

  return {
    ocean_freights: allOceanFreights as OceanFreight[],
    totalCount
  };
}
