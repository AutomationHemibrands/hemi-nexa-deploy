'use client';

import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { Column, ColumnDef } from '@tanstack/react-table';

export type TariffHTSException = {
  id: number;

  // PK
  hts_code: string | null;
  origin_country: string | null;
  destination_country: string | null;

  special_tariff_value: number | null;
  cost_group: string | null;
  user: string | null;

  start_date: string | null;
  end_date: string | null;
};

export const columns: ColumnDef<TariffHTSException>[] = [
  {
    id: 'id',
    accessorKey: 'id',
    header: ({ column }: { column: Column<TariffHTSException, unknown> }) => (
      <DataTableColumnHeader column={column} title='ID' />
    ),
    cell: ({ cell }) => <div>{cell.getValue<TariffHTSException['id']>()}</div>
  },
  {
    id: 'hts_code',
    accessorKey: 'hts_code',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='HTS Code' />
    ),
    cell: ({ cell }) => (
      <div>{cell.getValue<TariffHTSException['hts_code']>() ?? '—'}</div>
    )
  },
  {
    id: 'origin_country',
    accessorKey: 'origin_country',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Origin Country' />
    ),
    cell: ({ cell }) => (
      <div>{cell.getValue<TariffHTSException['origin_country']>() ?? '—'}</div>
    )
  },
  {
    id: 'destination_country',
    accessorKey: 'destination_country',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Destination Country' />
    ),
    cell: ({ cell }) => (
      <div>
        {cell.getValue<TariffHTSException['destination_country']>() ?? '—'}
      </div>
    )
  },
  {
    id: 'special_tariff_value',
    accessorKey: 'special_tariff_value',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Special Tariff Value' />
    ),
    cell: ({ cell }) => {
      const v = cell.getValue<TariffHTSException['special_tariff_value']>();
      return <div>{v != null ? v.toLocaleString() : '—'}</div>;
    }
  },
  {
    id: 'cost_group',
    accessorKey: 'cost_group',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Cost Group' />
    ),
    cell: ({ cell }) => (
      <div>{cell.getValue<TariffHTSException['cost_group']>() ?? '—'}</div>
    )
  },
  {
    id: 'start_date',
    accessorKey: 'start_date',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Start Date' />
    ),
    cell: ({ cell }) => {
      const raw = cell.getValue<TariffHTSException['start_date']>();
      if (!raw) return <span className='text-gray-400'>—</span>;
      return <div>{new Date(raw).toLocaleDateString('es-AR')}</div>;
    }
  },
  {
    id: 'end_date',
    accessorKey: 'end_date',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='End Date' />
    ),
    cell: ({ cell }) => {
      const raw = cell.getValue<TariffHTSException['end_date']>();
      if (!raw) return <span className='text-gray-400'>—</span>;

      const date = new Date(raw);
      const formatted = date.toLocaleDateString('es-AR');
      const isCurrent = date.getFullYear() === 2100;

      return (
        <span className={isCurrent ? 'text-green-500' : 'text-red-500'}>
          {formatted}
        </span>
      );
    }
  },
  {
    id: 'user',
    accessorKey: 'user',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='User' />
    ),
    cell: ({ cell }) => (
      <div>{cell.getValue<TariffHTSException['user']>() ?? '—'}</div>
    )
  }
];
