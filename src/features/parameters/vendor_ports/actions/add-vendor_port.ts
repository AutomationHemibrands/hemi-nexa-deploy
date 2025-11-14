'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { addVendorPortSchema } from './add-vendor_port-schema';
import db from '@/db';
import { vendorPortsTable } from '@/db/schema';
import { revalidatePath } from 'next/cache';
import { createVendorPortData } from '../lib/vendor_ports-factory';
import { and, eq } from 'drizzle-orm';

export const addVendorPort = authActionClient
  .metadata({ actionName: 'addVendorPort' })
  .inputSchema(addVendorPortSchema)
  .action(async ({ parsedInput, ctx }) => {
    const existing = await db
      .select({ id: vendorPortsTable.id })
      .from(vendorPortsTable)
      .where(
        and(
          eq(vendorPortsTable.vendor, parsedInput.vendor),
          eq(vendorPortsTable.country, parsedInput.country),
          eq(vendorPortsTable.port, parsedInput.port)
        )
      );
    if (existing.length > 0) {
      return {
        error:
          'A Vendor Port with this vendor, country and port already exists.'
      };
    }
    // 2. Crear datos reales con user_id incluido
    const vendor_port_data = createVendorPortData(
      parsedInput,
      ctx.session.user.id
    );
    // 3. Insert
    await db.insert(vendorPortsTable).values(vendor_port_data);
    revalidatePath('/dashboard/parameters/vendor_ports');
    return {
      message: 'Vendor Port added successfully.'
    };
  });
