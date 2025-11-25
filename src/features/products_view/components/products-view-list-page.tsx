import { productsViewSearchParamsCache } from '@/features/products_view/searchparams';
import { ProductsViewTableComponent } from './products-view-table/index';
import { columns } from './products-view-table/columns';
import { getProductsView } from '../data/get-products-view';

type ProductsViewListPage = {};

export default async function ProductsViewListPage({}: ProductsViewListPage) {
  const page = productsViewSearchParamsCache.get('page');
  const search = productsViewSearchParamsCache.get('name');
  const pageLimit = productsViewSearchParamsCache.get('perPage');
  const categories = productsViewSearchParamsCache.get('category');

  const stock = productsViewSearchParamsCache.get('stock');
  const vendor = productsViewSearchParamsCache.get('vendor');
  const brand_name = productsViewSearchParamsCache.get('brand_name');
  const category = productsViewSearchParamsCache.get('category');

  const sortBy = productsViewSearchParamsCache.get('sortBy');
  const sortDirection = productsViewSearchParamsCache.get('sortDirection');

  const filters = {
    page,
    limit: pageLimit,
    ...(search && { search }),
    ...(categories && { category: categories }),

    ...(stock && { stock: stock }),
    ...(vendor && { vendor: vendor }),
    ...(brand_name && { brand_name: brand_name }),
    ...(category && { category: category }),

    ...(sortBy && { sortBy }),
    ...(sortDirection && { sortDirection })
  };

  const data = await getProductsView(filters);
  const totalProducts = data.totalCount;
  const productsView = data.products;

  return (
    <ProductsViewTableComponent
      data={productsView}
      totalItems={totalProducts}
      columns={columns}
    />
  );
}
