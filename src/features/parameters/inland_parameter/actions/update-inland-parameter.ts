'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { updateInlandParameterSchema } from './update-inland-parameter-schema';
import db from '@/db';
import { inlandParametersTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';
import { ValidationError } from '@/lib/errors';
import { revalidatePath } from 'next/cache';

export const updateInlandParameter = authActionClient
  .metadata({ actionName: 'updateInlandParameter' })
  .inputSchema(updateInlandParameterSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { inland_type, port, country, zip_code, value, cost_group } =
      parsedInput;

    const userEmail = ctx.session?.user?.email;
    if (!userEmail) {
      throw new ValidationError('User not authenticated');
    }

    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    await db.transaction(async (tx) => {
      // 1. BUSCAR SI EXISTE UN ITEM CON LAS 3 COLUMNAS CLAVE
      const existing = await tx
        .select()
        .from(inlandParametersTable)
        .where(
          and(
            eq(inlandParametersTable.inland_type, inland_type),
            eq(inlandParametersTable.port, port),
            eq(inlandParametersTable.country, country),
            eq(inlandParametersTable.end_date, '2100-01-01T00:00:00Z') // solo el activo
          )
        )
        .limit(1);

      const activeRecord = existing[0];

      if (activeRecord) {
        // 2. HAY COINCIDENCIA → cerrar registro viejo
        await tx
          .update(inlandParametersTable)
          .set({
            end_date: yesterday.toISOString(),
            user: userEmail
          })
          .where(eq(inlandParametersTable.id, activeRecord.id));

        // 3. Insertar registro nuevo con la nueva tarifa
        await tx.insert(inlandParametersTable).values({
          inland_type,
          port,
          country,
          zip_code,
          value,
          cost_group,
          start_date: today.toISOString(),
          end_date: '2100-01-01T00:00:00Z',
          user: userEmail
        });
      } else {
        // 4. NO hay coincidencia → crear registro historico inicial
        await tx.insert(inlandParametersTable).values({
          inland_type,
          port,
          country,
          zip_code,
          value,
          cost_group,
          start_date: today.toISOString(),
          end_date: '2100-01-01T00:00:00Z',
          user: userEmail
        });
      }
    });

    revalidatePath('/dashboard/parameters/inland_parameters');

    return { message: 'Inland parameter updated successfully' };
  });
