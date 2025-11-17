'use client';

import { DataTableColumnHeader } from '@/components/ui/table/data-table-column-header';
import { Column, ColumnDef } from '@tanstack/react-table';

export type PortCost = {
  id: number;

  // PK
  logistic_cost: string | null;

  value: number | null;
  cost_group: string | null;
  user: string | null;

  start_date: string | null;
  end_date: string | null;
};

export const columns: ColumnDef<PortCost>[] = [
  {
    id: 'id',
    accessorKey: 'id',
    header: ({ column }: { column: Column<PortCost, unknown> }) => (
      <DataTableColumnHeader column={column} title='ID' />
    ),
    cell: ({ cell }) => <div>{cell.getValue<PortCost['id']>()}</div>
  },

  {
    id: 'logistic_cost',
    accessorKey: 'logistic_cost',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Logistic Cost' />
    ),
    cell: ({ cell }) => <div>{cell.getValue<PortCost['logistic_cost']>()}</div>
  },

  {
    id: 'value',
    accessorKey: 'value',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Value' />
    ),
    cell: ({ cell }) => {
      const v = cell.getValue<PortCost['value']>();
      return <div>{v != null ? v.toLocaleString() : ''}</div>;
    }
  },

  {
    id: 'cost_group',
    accessorKey: 'cost_group',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Cost Group' />
    ),
    cell: ({ cell }) => <div>{cell.getValue<PortCost['cost_group']>()}</div>
  },

  {
    id: 'start_date',
    accessorKey: 'start_date',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Start Date' />
    ),
    cell: ({ cell }) => {
      const value = cell.getValue<PortCost['start_date']>();
      if (!value) return <span className='text-gray-400'>—</span>;
      return <div>{new Date(value).toLocaleDateString('es-AR')}</div>;
    }
  },

  {
    id: 'end_date',
    accessorKey: 'end_date',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='End Date' />
    ),
    cell: ({ cell }) => {
      const raw = cell.getValue<PortCost['end_date']>();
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
    cell: ({ cell }) => <div>{cell.getValue<PortCost['user']>()}</div>
  }
];
