'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { deleteVendorPortSchema } from './delete-vendor_port-schema';
import db from '@/db';
import { vendorPortsTable } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { ValidationError } from '@/lib/errors';

export const deleteVendorPort = authActionClient
  .metadata({ actionName: 'deleteVendorPort' })
  .inputSchema(deleteVendorPortSchema)
  .action(async ({ parsedInput, ctx }) => {
    const result = await db
      .delete(vendorPortsTable)
      .where(and(eq(vendorPortsTable.id, parsedInput.id)));

    if (result.rowCount == 0) {
      throw new ValidationError('Vendor Port was not deleted');
    }

    revalidatePath('/dashboard/parameters/vendor_ports');

    return {
      message: 'Delete Vendor Port successful'
    };
  });
