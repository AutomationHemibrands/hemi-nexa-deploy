'use server';

import db from '@/db';
import {
  TariffHTSExceptionsTable,
  tariffHTSExceptionsTable
} from '@/db/schema';
import { count } from 'drizzle-orm';

export async function getTariffHTSExceptions(): Promise<{
  tariff_hts_exceptions: TariffHTSExceptionsTable[];
  totalCount: number;
}> {
  const allExceptions = await db.select().from(tariffHTSExceptionsTable);

  const [{ count: totalCount }] = await db
    .select({ count: count() })
    .from(tariffHTSExceptionsTable);

  return {
    tariff_hts_exceptions: allExceptions as TariffHTSExceptionsTable[],
    totalCount
  };
}
