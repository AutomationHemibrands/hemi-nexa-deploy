import { PortCostTable } from './port-cost-table/index';
import { columns } from './port-cost-table/columns';
import { getPortCost } from '../data/get-port-cost';

type PortCostListPage = {};

export default async function PortCostListPage({}: PortCostListPage) {
  const data = await getPortCost();
  const totalPortCosts = data.totalCount;
  const port_costs = data.port_costs;

  return (
    <PortCostTable
      data={port_costs}
      totalPortCosts={totalPortCosts}
      columns={columns}
    />
  );
}
