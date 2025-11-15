import { GroundFreightTable } from './ground-freight-table/index';
import { columns } from './ground-freight-table/columns';
import { getGroundFreights } from '../data/get-ground-freight';

type GroundFreightListPage = {};

export default async function GroundFreightListPage({}: GroundFreightListPage) {
  const data = await getGroundFreights();
  const totalGroundFreights = data.totalCount;
  const ground_freights = data.ground_freights;

  return (
    <GroundFreightTable
      data={ground_freights}
      /* Modificar nombre de esta prop */
      totalGroundFreights={totalGroundFreights}
      columns={columns}
    />
  );
}
