'use server';

import db from '@/db';
import { GroundFreight, groundFreightTable } from '@/db/schema';
import { count } from 'drizzle-orm';

export async function getGroundFreights(): Promise<{
  ground_freights: GroundFreight[];
  totalCount: number;
}> {
  const allGroundFreights = await db.select().from(groundFreightTable);

  const [{ count: totalCount }] = await db
    .select({ count: count() })
    .from(groundFreightTable);

  return {
    ground_freights: allGroundFreights as GroundFreight[],
    totalCount
  };
}
