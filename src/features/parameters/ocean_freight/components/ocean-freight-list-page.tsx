import { OceanFreightTable } from './ocean-freight-table/index';
import { columns } from './ocean-freight-table/columns';
import { getOceanFreights } from '../data/get-ocean-freight';

type OceanFreightListPage = {};

export default async function OceanFreightListPage({}: OceanFreightListPage) {
  const data = await getOceanFreights();
  const totalOceanFreights = data.totalCount;
  const ocean_freights = data.ocean_freights;

  return (
    <OceanFreightTable
      data={ocean_freights}
      totalOceanFreights={totalOceanFreights}
      columns={columns}
    />
  );
}
