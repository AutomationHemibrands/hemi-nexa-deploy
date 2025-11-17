import { TariffHTSExceptionsTable } from './tariff-hts-exceptions-table/index';
import { columns } from './tariff-hts-exceptions-table/columns';
import { getTariffHTSExceptions } from '../data/get-tariff-hts-exception';

type TariffHTSExceptionsListPage = {};

export default async function TariffHTSExceptionsListPage({}: TariffHTSExceptionsListPage) {
  const data = await getTariffHTSExceptions();
  const totalTariffHTSException = data.totalCount;
  const tariff_hts_exceptions = data.tariff_hts_exceptions;

  return (
    <TariffHTSExceptionsTable
      data={tariff_hts_exceptions}
      totalTariffHTSException={totalTariffHTSException}
      columns={columns}
    />
  );
}
