'use server';

import db from '@/db';
import { PortCost, portCostTable } from '@/db/schema';
import { count } from 'drizzle-orm';

export async function getPortCost(): Promise<{
  port_costs: PortCost[];
  totalCount: number;
}> {
  const allPortCosts = await db.select().from(portCostTable);

  const [{ count: totalCount }] = await db
    .select({ count: count() })
    .from(portCostTable);

  return {
    port_costs: allPortCosts as PortCost[],
    totalCount
  };
}
