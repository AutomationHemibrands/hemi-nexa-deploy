import { TariffParametersTable } from './tariff-parameters-table/index';
import { columns } from './tariff-parameters-table/columns';
import { getTariffParameters } from '../data/get-tariff-parameters';

type TariffParametersListPage = {};

export default async function TariffParametersListPage({}: TariffParametersListPage) {
  const data = await getTariffParameters();
  const totalTariffParameters = data.totalCount;
  const tariff_parameters = data.tariff_parameters;

  return (
    <TariffParametersTable
      data={tariff_parameters}
      totalTariffParameters={totalTariffParameters}
      columns={columns}
    />
  );
}
