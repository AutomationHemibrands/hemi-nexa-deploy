'use client';

import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { Column, ColumnDef } from '@tanstack/react-table';

export type TariffParameter = {
  id: number;

  // PK
  origin_country: string | null;
  destination_country: string | null;

  value: number | null;
  cost_group: string | null;
  duty_dependent: boolean | null;
  user: string | null;

  start_date: string | null;
  end_date: string | null;
};

export const columns: ColumnDef<TariffParameter>[] = [
  {
    id: 'id',
    accessorKey: 'id',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='ID' />
    ),
    cell: ({ cell }) => <div>{cell.getValue<TariffParameter['id']>()}</div>
  },
  {
    id: 'origin_country',
    accessorKey: 'origin_country',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='Origin Country' />
    ),
    cell: ({ cell }) => (
      <div>{cell.getValue<TariffParameter['origin_country']>() ?? '—'}</div>
    )
  },
  {
    id: 'destination_country',
    accessorKey: 'destination_country',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='Destination Country' />
    ),
    cell: ({ cell }) => (
      <div>
        {cell.getValue<TariffParameter['destination_country']>() ?? '—'}
      </div>
    )
  },
  {
    id: 'value',
    accessorKey: 'value',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='Value' />
    ),
    cell: ({ cell }) => {
      const v = cell.getValue<TariffParameter['value']>();
      return <div>{v != null ? v.toLocaleString() : '—'}</div>;
    }
  },
  {
    id: 'cost_group',
    accessorKey: 'cost_group',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='Cost Group' />
    ),
    cell: ({ cell }) => (
      <div>{cell.getValue<TariffParameter['cost_group']>() ?? '—'}</div>
    )
  },
  {
    id: 'duty_dependent',
    accessorKey: 'duty_dependent',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='Duty Dependent' />
    ),
    cell: ({ cell }) => {
      const v = cell.getValue<TariffParameter['duty_dependent']>();
      if (v == null) return <div className='text-gray-400'>—</div>;
      return <div>{v ? 'Yes' : 'No'}</div>;
    }
  },
  {
    id: 'start_date',
    accessorKey: 'start_date',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='Start Date' />
    ),
    cell: ({ cell }) => {
      const raw = cell.getValue<TariffParameter['start_date']>();
      if (!raw) return <span className='text-gray-400'>—</span>;
      return <div>{new Date(raw).toLocaleDateString('es-AR')}</div>;
    }
  },
  {
    id: 'end_date',
    accessorKey: 'end_date',
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='End Date' />
    ),
    cell: ({ cell }) => {
      const raw = cell.getValue<TariffParameter['end_date']>();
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
    header: ({ column }: { column: Column<TariffParameter, unknown> }) => (
      <DataTableColumnHeader column={column} title='User' />
    ),
    cell: ({ cell }) => (
      <div>{cell.getValue<TariffParameter['user']>() ?? '—'}</div>
    )
  }
];
