import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import ProductListSkeleton from '@/features/products/components/product-list-skeleton';
import { productSearchParamsCache } from '@/features/products/searchparams';
import { serializeProductParams } from '@/features/products/searchparams';
import { SearchParams } from 'nuqs/server';
import { Suspense } from 'react';

import PortCostListPage from '@/features/parameters/port_cost/components/port-cost-list-page';
import PortCostActions from '@/features/parameters/port_cost/components/port-cost-actions';

export const metadata = {
  title: 'Parameters: Port Cost'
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
          <Heading title='Port Cost' description='Manage Port Costs' />
          <PortCostActions />
        </div>

        <Separator />

        <Suspense key={key} fallback={<ProductListSkeleton />}>
          <PortCostListPage />
        </Suspense>
      </div>
    </PageContainer>
  );
}
