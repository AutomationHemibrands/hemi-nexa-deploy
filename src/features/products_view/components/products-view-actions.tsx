'use client';

import { Button, buttonVariants } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import NiceModal from '@ebay/nice-modal-react';
import { IconFileImport, IconPlus } from '@tabler/icons-react';
import Link from 'next/link';
import { ProductsActiveBulkAddModal } from './products-active-bulk-add-modal';
import { ProductsInactiveBulkAddModal } from './products-inactive-bulk-add-modal';
import { ProductsProjectBulkAddModal } from './products-project-bulk-add-modal';
/* import { ProductsGlobalSourcingBulkAddModal } from './products-global-sourcing-bulk-add-modal'; */

export function ProductsViewActions() {
  const openActive = () => NiceModal.show(ProductsActiveBulkAddModal);
  const openProject = () => NiceModal.show(ProductsProjectBulkAddModal);
  const openInactive = () => NiceModal.show(ProductsInactiveBulkAddModal);

  /* const openGlobal = () => NiceModal.show(ProductsGlobalSourcingBulkAddModal); */

  return (
    <div className='flex gap-2'>
      {/* Dropdown para Bulk Add */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button className={cn(buttonVariants(), 'text-xs md:text-sm')}>
            <IconFileImport className='mr-2 h-4 w-4' /> Bulk Add
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-48'>
          <DropdownMenuItem onSelect={openActive}>Bulk Active</DropdownMenuItem>
          <DropdownMenuItem onSelect={openInactive}>
            Bulk Inactive
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={openProject}>
            Bulk Project
          </DropdownMenuItem>
          <DropdownMenuItem
            className='cursor-pointer' /* onSelect={openGlobal} */
          >
            Bulk Global Sourcing
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Add new product */}
      <Link
        href='/dashboard/products_view/new'
        className={cn(buttonVariants(), 'text-xs md:text-sm')}
      >
        <IconPlus className='mr-2 h-4 w-4' /> Add New Product
      </Link>
    </div>
  );
}
