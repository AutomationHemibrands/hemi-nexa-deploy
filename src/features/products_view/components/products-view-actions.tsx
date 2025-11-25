'use client';

import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import NiceModal from '@ebay/nice-modal-react';
import { IconFileImport, IconPlus } from '@tabler/icons-react';
import Link from 'next/link';
import { ProductsViewBulkAddModal } from './products-view-bulk-add-modal';

export function ProductsViewActions() {
  const showBulkAddModal = () => {
    NiceModal.show(ProductsViewBulkAddModal);
  };

  return (
    <div className='flex gap-2'>
      <Button
        className={cn(buttonVariants(), 'text-xs md:text-sm')}
        onClick={showBulkAddModal}
      >
        <IconFileImport className='mr-2 h-4 w-4' /> Bulk Product Add
      </Button>
      <Link
        href='/dashboard/products_view/new'
        className={cn(buttonVariants(), 'text-xs md:text-sm')}
      >
        <IconPlus className='mr-2 h-4 w-4' /> Add New Product
      </Link>
    </div>
  );
}
