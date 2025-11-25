import { NavItem } from '@/types';

/* Acá definimos todo lo que sean constantes de toda la app en general */

// Prefijo para el data lake de las imágenes
export const BASE_PREFIX =
  'https://storagehemibrands.blob.core.windows.net/datalake/techfiles/APP/';

// Fecha limite y distinción de parametros activos
export const END_OF_TIME = '2100-01-01T00:00:00Z';

// Categorias - Stock
export const STOCK_OPTIONS = [
  { id: 'true', label: 'With Stock' },
  { id: 'false', label: 'Without Stock' }
];

// The following data is used for the sidebar navigation and Cmd K bar.
export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    url: '/dashboard/overview',
    icon: 'dashboard',
    isActive: false,
    shortcut: ['d', 'd'],
    items: []
  },
  {
    title: 'Products',
    url: '/dashboard/product',
    icon: 'product',
    shortcut: ['p', 'p'],
    isActive: false,
    items: []
  },
  {
    title: 'Parameters',
    url: '/dashboard/parameters',
    icon: 'userPen',
    shortcut: ['p', 'p'],
    isActive: false,
    items: [
      {
        title: 'All Parameters',
        url: '/dashboard/parameters',
        icon: 'dashboard',
        shortcut: ['m', 'm']
      },
      {
        title: 'HTS Codes',
        url: '/dashboard/parameters/HTS',
        icon: 'page',
        shortcut: ['m', 'm']
      },
      {
        title: 'Inland Parameters',
        url: '/dashboard/parameters/inland_parameter',
        icon: 'chevronLeft',
        shortcut: ['m', 'm']
      },
      {
        title: 'Ocean Freight',
        url: '/dashboard/parameters/ocean_freight',
        icon: 'moon',
        shortcut: ['m', 'm']
      },
      {
        title: 'Ground Freight',
        url: '/dashboard/parameters/ground_freight',
        icon: 'sun',
        shortcut: ['m', 'm']
      },
      {
        title: 'Port Cost',
        url: '/dashboard/parameters/port_cost',
        icon: 'kanban',
        shortcut: ['m', 'm']
      },
      {
        title: 'Tariff Parameters',
        url: '/dashboard/parameters/tariff_parameters',
        icon: 'warning',
        shortcut: ['m', 'm']
      },
      {
        title: 'Vendor Ports',
        url: '/dashboard/parameters/vendor_ports',
        icon: 'employee',
        shortcut: ['m', 'm']
      },
      {
        title: 'Tariff HTS Exceptions',
        url: '/dashboard/parameters/tariff_hts_exceptions',
        icon: 'ellipsis',
        shortcut: ['m', 'm']
      },
      {
        title: 'Incoterm Cost Group ',
        url: '/dashboard/parameters/incoterm_cost_group',
        icon: 'product',
        shortcut: ['m', 'm']
      },
      {
        title: 'Duties Commercial Agreements ',
        url: '/dashboard/parameters/duties_commercial_agreements',
        icon: 'warning',
        shortcut: ['m', 'm']
      },
      {
        title: 'Other Parameters',
        url: '/dashboard/parameters/other_parameters',
        icon: 'help',
        shortcut: ['m', 'm']
      }
    ]
  },
  {
    title: 'Product View Table',
    url: '/dashboard/products_view',
    icon: 'product',
    shortcut: ['p', 'p'],
    isActive: false,
    items: []
  }
];

export interface SaleUser {
  id: number;
  name: string;
  email: string;
  amount: string;
  image: string;
  initials: string;
}

export const recentSalesData: SaleUser[] = [
  {
    id: 1,
    name: 'Olivia Martin',
    email: 'olivia.martin@email.com',
    amount: '+$1,999.00',
    image: 'https://api.slingacademy.com/public/sample-users/1.png',
    initials: 'OM'
  },
  {
    id: 2,
    name: 'Jackson Lee',
    email: 'jackson.lee@email.com',
    amount: '+$39.00',
    image: 'https://api.slingacademy.com/public/sample-users/2.png',
    initials: 'JL'
  },
  {
    id: 3,
    name: 'Isabella Nguyen',
    email: 'isabella.nguyen@email.com',
    amount: '+$299.00',
    image: 'https://api.slingacademy.com/public/sample-users/3.png',
    initials: 'IN'
  },
  {
    id: 4,
    name: 'William Kim',
    email: 'will@email.com',
    amount: '+$99.00',
    image: 'https://api.slingacademy.com/public/sample-users/4.png',
    initials: 'WK'
  },
  {
    id: 5,
    name: 'Sofia Davis',
    email: 'sofia.davis@email.com',
    amount: '+$39.00',
    image: 'https://api.slingacademy.com/public/sample-users/5.png',
    initials: 'SD'
  }
];
