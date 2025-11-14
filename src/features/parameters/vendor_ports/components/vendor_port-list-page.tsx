/* import { productSearchParamsCache } from '@/features/products/searchparams'; */
import { VendorPortTable } from './vendor_port-table';
import { columns } from './vendor_port-table/columns';
import { getVendorPorts } from '../data/get-vendor_ports';

type VendorPortListPage = {};

export default async function VendorPortListPage({}: VendorPortListPage) {
  /* const page = productSearchParamsCache.get('page');
    const search = productSearchParamsCache.get('name');
    const pageLimit = productSearchParamsCache.get('perPage');
    const categories = productSearchParamsCache.get('category');
    const sortBy = productSearchParamsCache.get('sortBy');
    const sortDirection = productSearchParamsCache.get('sortDirection');

    const filters = {
        page,
        limit: pageLimit,
        ...(search && { search }),
        ...(categories && { category: categories }),
        ...(sortBy && { sortBy }),
        ...(sortDirection && { sortDirection })
    }; */

  const data = await getVendorPorts(/* filters */);
  const totalVendorPorts = data.totalCount;
  const vendor_ports = data.vendorPorts;

  return (
    <VendorPortTable
      data={vendor_ports}
      totalItems={totalVendorPorts}
      columns={columns}
    />
  );
}
