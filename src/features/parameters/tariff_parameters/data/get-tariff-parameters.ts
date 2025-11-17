'use server';

import db from '@/db';
import { TariffParameters, tariffParametersTable } from '@/db/schema';
import { count } from 'drizzle-orm';

export async function getTariffParameters(): Promise<{
  tariff_parameters: TariffParameters[];
  totalCount: number;
}> {
  const allTariffParameters = await db.select().from(tariffParametersTable);

  const [{ count: totalCount }] = await db
    .select({ count: count() })
    .from(tariffParametersTable);

  return {
    tariff_parameters: allTariffParameters as TariffParameters[],
    totalCount
  };
}
