import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { VendorPortActions } from '@/features/parameters/vendor_ports/components/vendor_port-actions';
import VendorPortListPage from '@/features/parameters/vendor_ports/components/vendor_port-list-page';
import ProductListSkeleton from '@/features/products/components/product-list-skeleton';
import { productSearchParamsCache } from '@/features/products/searchparams';
import { serializeProductParams } from '@/features/products/searchparams';
import { SearchParams } from 'nuqs/server';
import { Suspense } from 'react';

export const metadata = {
  title: 'Parameters: Vendor Ports'
};

type pageProps = {
  searchParams: Promise<SearchParams>;
};

export default async function Page(props: pageProps) {
  const searchParams = await props.searchParams;
  productSearchParamsCache.parse(searchParams);

  const key = serializeProductParams({ ...searchParams });

  return (
    <PageContainer scrollable={false}>
      <div className='flex flex-1 flex-col space-y-4'>
        <div className='flex items-center justify-between'>
          <Heading title='Vendor Ports' description='Manage Vendor Ports' />
          <VendorPortActions />
        </div>

        <Separator />

        {/* Input busqueda? */}
        {/* <Suspense fallback={<div className='h-9' />}>
            <ProductFilters />
        </Suspense> */}

        <Suspense key={key} fallback={<ProductListSkeleton />}>
          <VendorPortListPage />
        </Suspense>
      </div>
    </PageContainer>
  );
}
