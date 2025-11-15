import { HTSTable } from './hts-table';
import { columns } from './hts-table/columns';
import { getHTSCodes } from '../data/get-hts-codes';

type HTSListPage = {};

export default async function HTSListPage({}: HTSListPage) {
  const data = await getHTSCodes();
  const totalHTSCodes = data.totalCount;
  const hts_codes = data.htscodes;

  return (
    <HTSTable
      data={hts_codes}
      totalHTSCodes={totalHTSCodes}
      columns={columns}
    />
  );
}
