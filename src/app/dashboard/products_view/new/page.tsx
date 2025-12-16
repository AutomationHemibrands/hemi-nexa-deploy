import PageContainer from '@/components/layout/page-container';
import { Suspense } from 'react';
import ProductNewSkeleton from '@/features/products/components/product-new-skeleton';
import ProductViewNewPage from '@/features/products_view/components/products-view-new-page';

export const metadata = {
  title: 'Dashboard: New Product'
};

type SearchParams = {
  duplicateData?: string;
};

export default async function Page({
  searchParams
}: {
  searchParams?: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const duplicateData = params?.duplicateData;

  return (
    <PageContainer scrollable>
      <div className='flex-1 space-y-4'>
        <Suspense fallback={<ProductNewSkeleton />}>
          <ProductViewNewPage duplicateData={duplicateData} />
        </Suspense>
      </div>
    </PageContainer>
  );
}
