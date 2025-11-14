'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addInlandParameterSchema } from './add-inland-parameter-schema';
import db from '@/db';
import { inlandParametersTable } from '@/db/schema';
import { and, eq } from 'drizzle-orm';
import { ValidationError } from '@/lib/errors';
import { revalidatePath } from 'next/cache';

export const addInlandParameter = authActionClient
  .metadata({ actionName: 'addInlandParameter' })
  .inputSchema(addInlandParameterSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { inland_type, port, country, zip_code, value, cost_group } =
      parsedInput;

    const userEmail = ctx.session?.user?.email;
    if (!userEmail) {
      throw new ValidationError('User not authenticated');
    }

    // Juego de fechas para actualizar
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    await db.transaction(async (tx) => {
      // Busqueda de coincidencias en la DB teniendo en cuenta los n PK de cada parametro
      // En este caso son 3 -> inland_type, port y country. Además, el año 2100 indica el ultimo parametro valido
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
        // Si encontramos un parametro con esas características, updateamos su fecha y lo "invalidamos"
        await tx
          .update(inlandParametersTable)
          .set({
            end_date: yesterday.toISOString(),
            user: userEmail
          })
          .where(eq(inlandParametersTable.id, activeRecord.id));

        // Luego insertamos un registro identico pero con los valores actualizados y fecha nueva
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
        // Si no hay coincidencias en la busqueda, se inserta un nuevo parámetro como tal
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
