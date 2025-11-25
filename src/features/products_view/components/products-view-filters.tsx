'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Cross2Icon } from '@radix-ui/react-icons';
import { useQueryState } from 'nuqs';
import { DataTableFacetedFilter } from '@/components/ui/table/data-table-faceted-filter';
import { useTransitionContext } from '@/hooks/use-transition-context';
import { useDebouncedQueryState } from '@/hooks/use-debounced-query-state';
import { useQuery } from '@tanstack/react-query';
import { FilterSelect } from '@/components/ui/filter-select';
import { productsViewSearchParams } from '@/features/products_view/searchparams';
import { getVendors } from '../actions/get-vendors';
import { CATEGORIES } from '@/features/products/data/constants';
import { STOCK_OPTIONS } from '@/constants/data';

export function ProductsViewFilters() {
  const { startTransition } = useTransitionContext();

  const [name, setName] = useDebouncedQueryState(
    'name',
    productsViewSearchParams.name,
    {
      startTransition,
      shallow: false,
      debounceMs: 500
    }
  );

  const [category, setCategory] = useQueryState(
    'category',
    productsViewSearchParams.category.withOptions({
      startTransition,
      shallow: false
    })
  );

  const [stock, setStock] = useQueryState(
    'stock',
    productsViewSearchParams.stock.withOptions({
      startTransition,
      shallow: false
    })
  );

  const [vendor, setVendor] = useQueryState(
    'vendor',
    productsViewSearchParams.vendor.withOptions({
      startTransition,
      shallow: false
    })
  );

  const [page, setPage] = useQueryState(
    'page',
    productsViewSearchParams.page.withOptions({
      startTransition,
      shallow: false
    })
  );

  const { data: vendors = [] /* isLoading: isLoadingVendors */ } = useQuery({
    queryKey: ['vendors'],
    queryFn: () => getVendors()
  });

  const vendorOptions = React.useMemo(() => {
    return vendors.map((v) => ({
      value: v.id,
      label: v.label
    }));
  }, [vendors]);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setName(e.target?.value || null);
    if (page !== 1) setPage(1);
  };

  const handleCategoryChange = (values: string[] | undefined): void => {
    const categoryString =
      values && values.length > 0 ? values.join(',') : null;
    setCategory(categoryString);
    if (page !== 1) setPage(1);
  };

  const handleStockChange = (value: string | null): void => {
    setStock(value);
    if (page !== 1) setPage(1);
  };

  const handleVendorChange = React.useCallback(
    (values: string[] | undefined) => {
      const vendorString =
        values && values.length > 0 ? values.join(',') : null;
      setVendor(vendorString);
      if (page !== 1) setPage(1);
    },
    [setVendor, page, setPage]
  );

  // --- CORRECCIÓN 1: Memorizar vendorValues ---
  // Antes hacías vendor.split() directamente en el cuerpo, creando un array nuevo siempre.
  // Eso hacía que el useMemo de vendorColumn se reiniciara constantemente.
  const vendorValues = React.useMemo(() => {
    return vendor ? vendor.split(',') : [];
  }, [vendor]);

  const vendorColumn = React.useMemo(() => {
    return {
      getFilterValue: () => vendorValues,
      setFilterValue: handleVendorChange,
      getFacetedUniqueValues: () => new Map()
    };
  }, [vendorValues, handleVendorChange]);

  const handleResetFilters = (): void => {
    setStock(null);
    setVendor(null);
    setPage(1);
    setName(null);
    setCategory(null);
  };

  const categoryValues = category ? category.split(',') : [];

  const categoryColumn = {
    getFilterValue: () => categoryValues,
    setFilterValue: handleCategoryChange,
    getFacetedUniqueValues: () => new Map()
  };

  const hasActiveFilters =
    name !== null || category !== null || stock !== null || vendor !== null;

  return (
    <div className='flex w-full items-center gap-2'>
      <div className='flex flex-1 flex-wrap items-center gap-2'>
        <Input
          placeholder='Search products...'
          value={name || ''}
          onChange={handleNameChange}
          className='h-9 w-40 lg:w-56'
        />

        <DataTableFacetedFilter
          column={categoryColumn as any}
          title='Categoría'
          options={CATEGORIES}
          multiple={true}
        />

        <FilterSelect
          value={stock}
          onValueChange={handleStockChange}
          options={STOCK_OPTIONS}
          placeholder='Stock'
          isLoading={false}
          className='h-9 w-40 lg:w-48'
        />

        {/* --- CORRECCIÓN 3: Agregar multiple={true} --- */}
        <DataTableFacetedFilter
          column={vendorColumn as any}
          title='Vendor'
          options={vendorOptions}
          multiple={true} // <--- ¡ESTO FALTABA!
        />

        {hasActiveFilters && (
          <Button
            variant='outline'
            size='sm'
            className='h-9 border-dashed'
            onClick={handleResetFilters}
          >
            <Cross2Icon className='mr-2 h-4 w-4' />
            Clean Filters
          </Button>
        )}
      </div>
    </div>
  );
}
