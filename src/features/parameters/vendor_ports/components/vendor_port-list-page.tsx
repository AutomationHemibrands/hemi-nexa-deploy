import { VendorPortTable } from './vendor_port-table';
import { columns } from './vendor_port-table/columns';
import { getVendorPorts } from '../data/get-vendor_ports';

type VendorPortListPage = {};

export default async function VendorPortListPage({}: VendorPortListPage) {
  const data = await getVendorPorts(/* filters */);
  const totalVendorPorts = data.totalCount;
  const vendor_ports = data.vendorPorts;

  return (
    <VendorPortTable
      data={vendor_ports}
      totalVendorPorts={totalVendorPorts}
      columns={columns}
    />
  );
}
