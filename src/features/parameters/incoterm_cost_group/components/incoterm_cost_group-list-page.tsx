import { IncotermCostGroupTable } from './incoterm_cost_group-table';
import { columns } from './incoterm_cost_group-table/columns';
import { getIncotermCostGroups } from '../data/get-incoterm_cost_groups';

type IncotermCostGroupListPage = {};

export default async function IncotermCostGroupListPage({}: IncotermCostGroupListPage) {
  const data = await getIncotermCostGroups();
  const totalIncotermCostGroups = data.totalCount;
  const incoterm_cost_groups = data.incoterm_cost_groups;

  return (
    <IncotermCostGroupTable
      data={incoterm_cost_groups}
      totalIncotermCostGroupCodes={totalIncotermCostGroups}
      columns={columns}
    />
  );
}
