import { InlandParameterTable } from './inland-parameter-table';
import { columns } from './inland-parameter-table/columns';
import { getInlandParameters } from '../data/get-inland-parameter';

type InlandParameterListPage = {};

export default async function InlandParameterListPage({}: InlandParameterListPage) {
  const data = await getInlandParameters(/* filters */);
  const totalInlandParameters = data.totalCount;
  const inland_parameters = data.inland_parameters;

  return (
    <InlandParameterTable
      data={inland_parameters}
      totalInlandParameters={totalInlandParameters}
      columns={columns}
    />
  );
}
