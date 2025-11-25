'use server';

import { authActionClient } from '@/lib/actions/safe-action';
import { downloadProductsViewSchema } from './download-products-view-schema';
import { getProductsView } from '../data/get-products-view';
import { createExcelBase64, ExcelColumnConfig } from '@/lib/excel';
import { EXCEL_DEFAULT_MIME_TYPE } from '@/mime_types';

/* interface ProductView {
  tech_sku_id: number;
  user: string | null;
  hemicode: string | null;
  status: string | null;
  image_in_process: boolean | null;
  factory_code: string | null;
  factory_mold: string | null;
  item_upc: string | null;
  case_upc: string | null;
  vendor: string | null;
  brand_name: string | null;
  origin_country: string | null;
  pre_price: boolean | null;
  factory_name: string | null;
  description: string | null;
  short_description: string | null;
  super_category: string | null;
  category: string | null;
  sub_category: string | null;
  consumer_use: string | null;
  set_collection: string | null;
  product_collection: string | null;
  process_type: string | null;
  season: string | null;
  color_family: string | null;
  color_description: string | null;
  pantone_code: string | null;
  tosaf_code: string | null;
  raw_material: string | null;
  finishing: string | null;
  shipping_pack: string | null;
  label: string | null;
  packing: string | null;
  pieces_per_unit: number | null;
  case_pack: number | null;
  pieces_per_carton: number | null;
  carton_per_american_pallet: number | null;
  estimated_carton_per_american_pallet: number | null;
  ti: number | null;
  hi: number | null;
  product_or_kit: string | null;
  notes: string | null;
  product_length_mm: number | null;
  product_height_mm: number | null;
  product_width_mm: number | null;
  product_weight_kg: number | null;
  product_volume_ml: number | null;
  product_length_in: number | null;
  product_height_in: number | null;
  product_width_in: number | null;
  product_weight_lb: number | null;
  product_volume_oz: number | null;
  set_length_mm: number | null;
  set_height_mm: number | null;
  set_width_mm: number | null;
  set_weight_kg: number | null;
  set_weight_lb: number | null;
  set_length_in: number | null;
  set_height_in: number | null;
  set_width_in: number | null;
  box_length_mm: number | null;
  box_height_mm: number | null;
  box_width_mm: number | null;
  carton_weight_kg: number | null;
  box_length_in: number | null;
  box_height_in: number | null;
  box_width_in: number | null;
  carton_weight_lb: number | null;
  pieces_per_polybag: number | null;
  polybag_per_pallet: number | null;
  polybag_pallet_type: string | null;
  polybag_product_pallets_per_40hc: number | null;
  polybag_product_pallets_per_45hc: number | null;
  polybag_product_pallets_per_40std: number | null;
  polybag_product_pallets_per_20std: number | null;
  polybag_product_pallets_per_53ft: number | null;
  polybag_length_mm: number | null;
  polybag_width_mm: number | null;
  polybag_height_mm: number | null;
  polybag_length_in: number | null;
  polybag_width_in: number | null;
  polybag_height_in: number | null;
  polybag_to_case_length_mm: number | null;
  polybag_to_case_width_mm: number | null;
  polybag_to_case_height_mm: number | null;
  polybag_to_case_length_in: number | null;
  polybag_to_case_width_in: number | null;
  polybag_to_case_height_in: number | null;
  case_cbm: number | null;
  cbm_const: number | null;
  case_cft: number | null;
  loading_type: string | null;
  stacked_pallets: number | null;
  receiving_carton_per_pallet: number | null;
  hts_code: string | null;
  hts_duty: number | null;
  hts_type: string | null;
  hts_product_subtype: string | null;
  fob_current_cost_value: number | null;
  fob_current_cost_start_date: Date | string | null; // Usar Date si Drizzle mapea a Date
  fob_current_cost_update_commentary: string | null;
  exw_current_cost_value: number | null;
  exw_current_cost_start_date: Date | string | null;
  exw_current_cost_update_commentary: string | null;
  ddp_current_cost_value: number | null;
  ddp_current_cost_start_date: Date | string | null;
  ddp_current_cost_update_commentary: string | null;
  cnf_diff_current_cost_value: number | null;
  cnf_diff_current_cost_start_date: Date | string | null;
  cnf_diff_current_cost_update_commentary: string | null;
  cnf_current_cost_value: number | null;
  cnf_current_cost_start_date: Date | string | null;
  cnf_current_cost_update_commentary: string | null;
  mrsp: number | null;
  commission_percentage: number | null;
  commission_amount: number | null;
  duty_percentage: number | null;
  fixed_duty_per_piece: number | null;
  duty_cost: number | null;
  tariff: number | null;
  max_carton_per_weight: number | null;
  max_case_pack_per_weight: number | null;
  confirmed_carton_per_40hc: number | null;
  calculated_cartons_40hc_per_volume: number | null;
  calculated_case_pack_40hc_per_volume: number | null;
  optimal_cartons_per_40hc: number | null;
  optimal_pieces_per_40hc: number | null;
  confirmed_carton_per_45hc: number | null;
  calculated_cartons_45hc_per_volume: number | null;
  calculated_case_pack_45hc_per_volume: number | null;
  optimal_cartons_per_45hc: number | null;
  optimal_pieces_per_45hc: number | null;
  confirmed_carton_per_40std: number | null;
  calculated_cartons_40std_per_volume: number | null;
  calculated_case_pack_40std_per_volume: number | null;
  optimal_cartons_per_40std: number | null;
  optimal_pieces_per_40std: number | null;
  confirmed_carton_per_20std: number | null;
  calculated_cartons_20std_per_volume: number | null;
  calculated_case_pack_20std_per_volume: number | null;
  optimal_cartons_per_20std: number | null;
  optimal_pieces_per_20std: number | null;
  confirmed_carton_per_53ft: number | null;
  calculated_cartons_53ft_per_volume: number | null;
  calculated_case_pack_53ft_per_volume: number | null;
  optimal_cartons_per_53ft: number | null;
  optimal_pieces_per_53ft: number | null;
  logistic_cost_40hc: number | null;
  logistic_cost_45hc: number | null;
  logistic_cost_40std: number | null;
  logistic_cost_20std: number | null;
  logistic_cost_53ft: number | null;
  landed_cost_40hc: number | null;
  landed_cost_45hc: number | null;
  landed_cost_40std: number | null;
  landed_cost_20std: number | null;
  landed_cost_53ft: number | null;
  image_path: string | null;
  average_cost: string | number | null; // El tipo 'numeric' de PG puede ser string o number en JS/TS
  inventory_today: number | null;
  inventory_today_7: number | null;
  inventory_today_14: number | null;
  inventory_today_21: number | null;
  inventory_today_49: number | null;
  inventory_today_77: number | null;
  inventory_today_105: number | null;
} */

import { ProductsViewTable } from '@/db/schema';

// --- Constante COLUMN_CONFIGS con las 160 columnas ---
const dateToString = (dateValue: Date | string | null): string => {
  if (!dateValue) return '';
  const date = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
  // Añade una verificación de si es una fecha válida después de la conversión
  return isNaN(date.getTime()) ? '' : date.toLocaleDateString('es-AR');
};

const boolToText = (boolValue: boolean | null): string => {
  if (boolValue === true) return 'Sí';
  if (boolValue === false) return 'No';
  return '';
};

const numberToFixed2 = (numValue: number | null): string => {
  return typeof numValue === 'number' ? numValue.toFixed(2) : '';
};

const numberToString = (numValue: number | null): string => {
  return typeof numValue === 'number' ? numValue.toString() : '';
};

const COLUMN_CONFIGS: Record<
  keyof ProductsViewTable,
  ExcelColumnConfig<ProductsViewTable>
> = {
  // Campos principales
  tech_sku_id: {
    id: 'tech_sku_id',
    header: 'ID SKU Técnico',
    format: (_, row) => row.tech_sku_id?.toString() ?? ''
  },
  hemicode: {
    id: 'hemicode',
    header: 'Hemicode',
    format: (_, row) => row.hemicode || ''
  },
  status: {
    id: 'status',
    header: 'Estado',
    format: (_, row) => row.status || ''
  },
  image_in_process: {
    id: 'image_in_process',
    header: 'Imagen en Proceso',
    format: (_, row) => boolToText(row.image_in_process)
  },
  factory_code: {
    id: 'factory_code',
    header: 'Código de Fábrica',
    format: (_, row) => row.factory_code || ''
  },
  factory_mold: {
    id: 'factory_mold',
    header: 'Molde de Fábrica',
    format: (_, row) => row.factory_mold || ''
  },
  item_upc: {
    id: 'item_upc',
    header: 'UPC Artículo',
    format: (_, row) => row.item_upc || ''
  },
  case_upc: {
    id: 'case_upc',
    header: 'UPC Caja',
    format: (_, row) => row.case_upc || ''
  },
  vendor: {
    id: 'vendor',
    header: 'Proveedor',
    format: (_, row) => row.vendor || ''
  },
  brand_name: {
    id: 'brand_name',
    header: 'Marca',
    format: (_, row) => row.brand_name || ''
  },
  origin_country: {
    id: 'origin_country',
    header: 'País de Origen',
    format: (_, row) => row.origin_country || ''
  },
  pre_price: {
    id: 'pre_price',
    header: 'Pre Precio',
    format: (_, row) => boolToText(row.pre_price)
  },
  factory_name: {
    id: 'factory_name',
    header: 'Nombre de Fábrica',
    format: (_, row) => row.factory_name || ''
  },
  description: {
    id: 'description',
    header: 'Descripción',
    format: (_, row) => row.description || ''
  },
  short_description: {
    id: 'short_description',
    header: 'Descripción Corta',
    format: (_, row) => row.short_description || ''
  },
  super_category: {
    id: 'super_category',
    header: 'Super Categoría',
    format: (_, row) => row.super_category || ''
  },
  category: {
    id: 'category',
    header: 'Categoría',
    format: (_, row) => row.category || ''
  },
  sub_category: {
    id: 'sub_category',
    header: 'Sub Categoría',
    format: (_, row) => row.sub_category || ''
  },
  consumer_use: {
    id: 'consumer_use',
    header: 'Uso Consumidor',
    format: (_, row) => row.consumer_use || ''
  },
  set_collection: {
    id: 'set_collection',
    header: 'Colección Set',
    format: (_, row) => row.set_collection || ''
  },
  product_collection: {
    id: 'product_collection',
    header: 'Colección Producto',
    format: (_, row) => row.product_collection || ''
  },
  process_type: {
    id: 'process_type',
    header: 'Tipo de Proceso',
    format: (_, row) => row.process_type || ''
  },
  season: {
    id: 'season',
    header: 'Temporada',
    format: (_, row) => row.season || ''
  },
  color_family: {
    id: 'color_family',
    header: 'Familia de Color',
    format: (_, row) => row.color_family || ''
  },
  color_description: {
    id: 'color_description',
    header: 'Descripción de Color',
    format: (_, row) => row.color_description || ''
  },
  pantone_code: {
    id: 'pantone_code',
    header: 'Código Pantone',
    format: (_, row) => row.pantone_code || ''
  },
  tosaf_code: {
    id: 'tosaf_code',
    header: 'Código Tosaf',
    format: (_, row) => row.tosaf_code || ''
  },
  raw_material: {
    id: 'raw_material',
    header: 'Materia Prima',
    format: (_, row) => row.raw_material || ''
  },
  finishing: {
    id: 'finishing',
    header: 'Acabado',
    format: (_, row) => row.finishing || ''
  },
  shipping_pack: {
    id: 'shipping_pack',
    header: 'Paquete de Envío',
    format: (_, row) => row.shipping_pack || ''
  },
  label: {
    id: 'label',
    header: 'Etiqueta',
    format: (_, row) => row.label || ''
  },
  packing: {
    id: 'packing',
    header: 'Empaque',
    format: (_, row) => row.packing || ''
  },

  // Campos de cantidad y apilamiento
  pieces_per_unit: {
    id: 'pieces_per_unit',
    header: 'Piezas por Unidad',
    format: (_, row) => numberToString(row.pieces_per_unit)
  },
  case_pack: {
    id: 'case_pack',
    header: 'Case Pack',
    format: (_, row) => numberToString(row.case_pack)
  },
  pieces_per_carton: {
    id: 'pieces_per_carton',
    header: 'Piezas por Cartón',
    format: (_, row) => numberToString(row.pieces_per_carton)
  },
  carton_per_american_pallet: {
    id: 'carton_per_american_pallet',
    header: 'Cartón por Pallet Americano',
    format: (_, row) => numberToString(row.carton_per_american_pallet)
  },
  estimated_carton_per_american_pallet: {
    id: 'estimated_carton_per_american_pallet',
    header: 'Cartón Estimado por Pallet Americano',
    format: (_, row) => numberToFixed2(row.estimated_carton_per_american_pallet)
  },
  ti: { id: 'ti', header: 'TI', format: (_, row) => numberToString(row.ti) },
  hi: { id: 'hi', header: 'HI', format: (_, row) => numberToString(row.hi) },
  product_or_kit: {
    id: 'product_or_kit',
    header: 'Producto o Kit',
    format: (_, row) => row.product_or_kit || ''
  },
  notes: { id: 'notes', header: 'Notas', format: (_, row) => row.notes || '' },

  // Dimensiones del Producto (mm)
  product_length_mm: {
    id: 'product_length_mm',
    header: 'Largo Producto (mm)',
    format: (_, row) => numberToFixed2(row.product_length_mm)
  },
  product_height_mm: {
    id: 'product_height_mm',
    header: 'Alto Producto (mm)',
    format: (_, row) => numberToFixed2(row.product_height_mm)
  },
  product_width_mm: {
    id: 'product_width_mm',
    header: 'Ancho Producto (mm)',
    format: (_, row) => numberToFixed2(row.product_width_mm)
  },
  product_weight_kg: {
    id: 'product_weight_kg',
    header: 'Peso Producto (kg)',
    format: (_, row) => numberToFixed2(row.product_weight_kg)
  },
  product_volume_ml: {
    id: 'product_volume_ml',
    header: 'Volumen Producto (ml)',
    format: (_, row) => numberToFixed2(row.product_volume_ml)
  },

  // Dimensiones del Producto (in/lb/oz)
  product_length_in: {
    id: 'product_length_in',
    header: 'Largo Producto (in)',
    format: (_, row) => numberToFixed2(row.product_length_in)
  },
  product_height_in: {
    id: 'product_height_in',
    header: 'Alto Producto (in)',
    format: (_, row) => numberToFixed2(row.product_height_in)
  },
  product_width_in: {
    id: 'product_width_in',
    header: 'Ancho Producto (in)',
    format: (_, row) => numberToFixed2(row.product_width_in)
  },
  product_weight_lb: {
    id: 'product_weight_lb',
    header: 'Peso Producto (lb)',
    format: (_, row) => numberToFixed2(row.product_weight_lb)
  },
  product_volume_oz: {
    id: 'product_volume_oz',
    header: 'Volumen Producto (oz)',
    format: (_, row) => numberToFixed2(row.product_volume_oz)
  },

  // Dimensiones del Set
  set_length_mm: {
    id: 'set_length_mm',
    header: 'Largo Set (mm)',
    format: (_, row) => numberToFixed2(row.set_length_mm)
  },
  set_height_mm: {
    id: 'set_height_mm',
    header: 'Alto Set (mm)',
    format: (_, row) => numberToFixed2(row.set_height_mm)
  },
  set_width_mm: {
    id: 'set_width_mm',
    header: 'Ancho Set (mm)',
    format: (_, row) => numberToFixed2(row.set_width_mm)
  },
  set_weight_kg: {
    id: 'set_weight_kg',
    header: 'Peso Set (kg)',
    format: (_, row) => numberToFixed2(row.set_weight_kg)
  },
  set_weight_lb: {
    id: 'set_weight_lb',
    header: 'Peso Set (lb)',
    format: (_, row) => numberToFixed2(row.set_weight_lb)
  },
  set_length_in: {
    id: 'set_length_in',
    header: 'Largo Set (in)',
    format: (_, row) => numberToFixed2(row.set_length_in)
  },
  set_height_in: {
    id: 'set_height_in',
    header: 'Alto Set (in)',
    format: (_, row) => numberToFixed2(row.set_height_in)
  },
  set_width_in: {
    id: 'set_width_in',
    header: 'Ancho Set (in)',
    format: (_, row) => numberToFixed2(row.set_width_in)
  },

  // Dimensiones de la Caja/Cartón
  box_length_mm: {
    id: 'box_length_mm',
    header: 'Largo Caja (mm)',
    format: (_, row) => numberToFixed2(row.box_length_mm)
  },
  box_height_mm: {
    id: 'box_height_mm',
    header: 'Alto Caja (mm)',
    format: (_, row) => numberToFixed2(row.box_height_mm)
  },
  box_width_mm: {
    id: 'box_width_mm',
    header: 'Ancho Caja (mm)',
    format: (_, row) => numberToFixed2(row.box_width_mm)
  },
  carton_weight_kg: {
    id: 'carton_weight_kg',
    header: 'Peso Cartón (kg)',
    format: (_, row) => numberToFixed2(row.carton_weight_kg)
  },
  box_length_in: {
    id: 'box_length_in',
    header: 'Largo Caja (in)',
    format: (_, row) => numberToFixed2(row.box_length_in)
  },
  box_height_in: {
    id: 'box_height_in',
    header: 'Alto Caja (in)',
    format: (_, row) => numberToFixed2(row.box_height_in)
  },
  box_width_in: {
    id: 'box_width_in',
    header: 'Ancho Caja (in)',
    format: (_, row) => numberToFixed2(row.box_width_in)
  },
  carton_weight_lb: {
    id: 'carton_weight_lb',
    header: 'Peso Cartón (lb)',
    format: (_, row) => numberToFixed2(row.carton_weight_lb)
  },

  // Dimensiones y paletizado de Polybag
  pieces_per_polybag: {
    id: 'pieces_per_polybag',
    header: 'Piezas por Polybag',
    format: (_, row) => numberToString(row.pieces_per_polybag)
  },
  polybag_per_pallet: {
    id: 'polybag_per_pallet',
    header: 'Polybag por Pallet',
    format: (_, row) => numberToString(row.polybag_per_pallet)
  },
  polybag_pallet_type: {
    id: 'polybag_pallet_type',
    header: 'Tipo de Pallet Polybag',
    format: (_, row) => row.polybag_pallet_type || ''
  },
  polybag_product_pallets_per_40hc: {
    id: 'polybag_product_pallets_per_40hc',
    header: 'Pallets Polybag por 40HC',
    format: (_, row) => numberToString(row.polybag_product_pallets_per_40hc)
  },
  polybag_product_pallets_per_45hc: {
    id: 'polybag_product_pallets_per_45hc',
    header: 'Pallets Polybag por 45HC',
    format: (_, row) => numberToString(row.polybag_product_pallets_per_45hc)
  },
  polybag_product_pallets_per_40std: {
    id: 'polybag_product_pallets_per_40std',
    header: 'Pallets Polybag por 40STD',
    format: (_, row) => numberToString(row.polybag_product_pallets_per_40std)
  },
  polybag_product_pallets_per_20std: {
    id: 'polybag_product_pallets_per_20std',
    header: 'Pallets Polybag por 20STD',
    format: (_, row) => numberToString(row.polybag_product_pallets_per_20std)
  },
  polybag_product_pallets_per_53ft: {
    id: 'polybag_product_pallets_per_53ft',
    header: 'Pallets Polybag por 53FT',
    format: (_, row) => numberToString(row.polybag_product_pallets_per_53ft)
  },
  polybag_length_mm: {
    id: 'polybag_length_mm',
    header: 'Largo Polybag (mm)',
    format: (_, row) => numberToFixed2(row.polybag_length_mm)
  },
  polybag_width_mm: {
    id: 'polybag_width_mm',
    header: 'Ancho Polybag (mm)',
    format: (_, row) => numberToFixed2(row.polybag_width_mm)
  },
  polybag_height_mm: {
    id: 'polybag_height_mm',
    header: 'Alto Polybag (mm)',
    format: (_, row) => numberToFixed2(row.polybag_height_mm)
  },
  polybag_length_in: {
    id: 'polybag_length_in',
    header: 'Largo Polybag (in)',
    format: (_, row) => numberToFixed2(row.polybag_length_in)
  },
  polybag_width_in: {
    id: 'polybag_width_in',
    header: 'Ancho Polybag (in)',
    format: (_, row) => numberToFixed2(row.polybag_width_in)
  },
  polybag_height_in: {
    id: 'polybag_height_in',
    header: 'Alto Polybag (in)',
    format: (_, row) => numberToFixed2(row.polybag_height_in)
  },
  polybag_to_case_length_mm: {
    id: 'polybag_to_case_length_mm',
    header: 'Largo Polybag a Caja (mm)',
    format: (_, row) => numberToFixed2(row.polybag_to_case_length_mm)
  },
  polybag_to_case_width_mm: {
    id: 'polybag_to_case_width_mm',
    header: 'Ancho Polybag a Caja (mm)',
    format: (_, row) => numberToFixed2(row.polybag_to_case_width_mm)
  },
  polybag_to_case_height_mm: {
    id: 'polybag_to_case_height_mm',
    header: 'Alto Polybag a Caja (mm)',
    format: (_, row) => numberToFixed2(row.polybag_to_case_height_mm)
  },
  polybag_to_case_length_in: {
    id: 'polybag_to_case_length_in',
    header: 'Largo Polybag a Caja (in)',
    format: (_, row) => numberToFixed2(row.polybag_to_case_length_in)
  },
  polybag_to_case_width_in: {
    id: 'polybag_to_case_width_in',
    header: 'Ancho Polybag a Caja (in)',
    format: (_, row) => numberToFixed2(row.polybag_to_case_width_in)
  },
  polybag_to_case_height_in: {
    id: 'polybag_to_case_height_in',
    header: 'Alto Polybag a Caja (in)',
    format: (_, row) => numberToFixed2(row.polybag_to_case_height_in)
  },

  // CBM/CFT y Logística
  case_cbm: {
    id: 'case_cbm',
    header: 'CBM Caja',
    format: (_, row) => numberToFixed2(row.case_cbm)
  },
  cbm_const: {
    id: 'cbm_const',
    header: 'CBM Const',
    format: (_, row) => numberToFixed2(row.cbm_const)
  },
  case_cft: {
    id: 'case_cft',
    header: 'CFT Caja',
    format: (_, row) => numberToFixed2(row.case_cft)
  },
  loading_type: {
    id: 'loading_type',
    header: 'Tipo de Carga',
    format: (_, row) => row.loading_type || ''
  },
  stacked_pallets: {
    id: 'stacked_pallets',
    header: 'Pallets Apilados',
    format: (_, row) => numberToString(row.stacked_pallets)
  },
  receiving_carton_per_pallet: {
    id: 'receiving_carton_per_pallet',
    header: 'Cartón de Recepción por Pallet',
    format: (_, row) => numberToString(row.receiving_carton_per_pallet)
  },

  // Códigos HTS
  hts_code: {
    id: 'hts_code',
    header: 'Código HTS',
    format: (_, row) => row.hts_code || ''
  },
  hts_duty: {
    id: 'hts_duty',
    header: 'Arancel HTS',
    format: (_, row) => numberToFixed2(row.hts_duty)
  },
  hts_type: {
    id: 'hts_type',
    header: 'Tipo HTS',
    format: (_, row) => row.hts_type || ''
  },
  hts_product_subtype: {
    id: 'hts_product_subtype',
    header: 'Subtipo Producto HTS',
    format: (_, row) => row.hts_product_subtype || ''
  },

  // Costos FOB
  fob_current_cost_value: {
    id: 'fob_current_cost_value',
    header: 'Valor Costo FOB Actual',
    format: (_, row) => numberToFixed2(row.fob_current_cost_value)
  },
  fob_current_cost_start_date: {
    id: 'fob_current_cost_start_date',
    header: 'Fecha Inicio Costo FOB Actual',
    format: (_, row) => dateToString(row.fob_current_cost_start_date)
  },
  fob_current_cost_update_commentary: {
    id: 'fob_current_cost_update_commentary',
    header: 'Comentario Actualización Costo FOB',
    format: (_, row) => row.fob_current_cost_update_commentary || ''
  },

  // Costos EXW
  exw_current_cost_value: {
    id: 'exw_current_cost_value',
    header: 'Valor Costo EXW Actual',
    format: (_, row) => numberToFixed2(row.exw_current_cost_value)
  },
  exw_current_cost_start_date: {
    id: 'exw_current_cost_start_date',
    header: 'Fecha Inicio Costo EXW Actual',
    format: (_, row) => dateToString(row.exw_current_cost_start_date)
  },
  exw_current_cost_update_commentary: {
    id: 'exw_current_cost_update_commentary',
    header: 'Comentario Actualización Costo EXW',
    format: (_, row) => row.exw_current_cost_update_commentary || ''
  },

  // Costos DDP
  ddp_current_cost_value: {
    id: 'ddp_current_cost_value',
    header: 'Valor Costo DDP Actual',
    format: (_, row) => numberToFixed2(row.ddp_current_cost_value)
  },
  ddp_current_cost_start_date: {
    id: 'ddp_current_cost_start_date',
    header: 'Fecha Inicio Costo DDP Actual',
    format: (_, row) => dateToString(row.ddp_current_cost_start_date)
  },
  ddp_current_cost_update_commentary: {
    id: 'ddp_current_cost_update_commentary',
    header: 'Comentario Actualización Costo DDP',
    format: (_, row) => row.ddp_current_cost_update_commentary || ''
  },

  // Costos CNF Diff
  cnf_diff_current_cost_value: {
    id: 'cnf_diff_current_cost_value',
    header: 'Valor Costo CNF Diff Actual',
    format: (_, row) => numberToFixed2(row.cnf_diff_current_cost_value)
  },
  cnf_diff_current_cost_start_date: {
    id: 'cnf_diff_current_cost_start_date',
    header: 'Fecha Inicio Costo CNF Diff Actual',
    format: (_, row) => dateToString(row.cnf_diff_current_cost_start_date)
  },
  cnf_diff_current_cost_update_commentary: {
    id: 'cnf_diff_current_cost_update_commentary',
    header: 'Comentario Actualización Costo CNF Diff',
    format: (_, row) => row.cnf_diff_current_cost_update_commentary || ''
  },

  // Costos CNF
  cnf_current_cost_value: {
    id: 'cnf_current_cost_value',
    header: 'Valor Costo CNF Actual',
    format: (_, row) => numberToFixed2(row.cnf_current_cost_value)
  },
  cnf_current_cost_start_date: {
    id: 'cnf_current_cost_start_date',
    header: 'Fecha Inicio Costo CNF Actual',
    format: (_, row) => dateToString(row.cnf_current_cost_start_date)
  },
  cnf_current_cost_update_commentary: {
    id: 'cnf_current_cost_update_commentary',
    header: 'Comentario Actualización Costo CNF',
    format: (_, row) => row.cnf_current_cost_update_commentary || ''
  },

  // Precios y Aranceles
  mrsp: {
    id: 'mrsp',
    header: 'MRSP',
    format: (_, row) => numberToFixed2(row.mrsp)
  },
  commission_percentage: {
    id: 'commission_percentage',
    header: 'Porcentaje Comisión',
    format: (_, row) => numberToFixed2(row.commission_percentage)
  },
  commission_amount: {
    id: 'commission_amount',
    header: 'Monto Comisión',
    format: (_, row) => numberToFixed2(row.commission_amount)
  },
  duty_percentage: {
    id: 'duty_percentage',
    header: 'Porcentaje Arancel',
    format: (_, row) => numberToFixed2(row.duty_percentage)
  },
  fixed_duty_per_piece: {
    id: 'fixed_duty_per_piece',
    header: 'Arancel Fijo por Pieza',
    format: (_, row) => numberToFixed2(row.fixed_duty_per_piece)
  },
  duty_cost: {
    id: 'duty_cost',
    header: 'Costo Arancel',
    format: (_, row) => numberToFixed2(row.duty_cost)
  },
  tariff: {
    id: 'tariff',
    header: 'Tarifa',
    format: (_, row) => numberToFixed2(row.tariff)
  },
  max_carton_per_weight: {
    id: 'max_carton_per_weight',
    header: 'Max Cartón por Peso',
    format: (_, row) => numberToFixed2(row.max_carton_per_weight)
  },
  max_case_pack_per_weight: {
    id: 'max_case_pack_per_weight',
    header: 'Max Case Pack por Peso',
    format: (_, row) => numberToFixed2(row.max_case_pack_per_weight)
  },

  // Optimización de Contenedores 40HC
  confirmed_carton_per_40hc: {
    id: 'confirmed_carton_per_40hc',
    header: 'Cartones Confirmados por 40HC',
    format: (_, row) => numberToString(row.confirmed_carton_per_40hc)
  },
  calculated_cartons_40hc_per_volume: {
    id: 'calculated_cartons_40hc_per_volume',
    header: 'Cartones Calculados 40HC (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_cartons_40hc_per_volume)
  },
  calculated_case_pack_40hc_per_volume: {
    id: 'calculated_case_pack_40hc_per_volume',
    header: 'Case Pack Calculado 40HC (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_case_pack_40hc_per_volume)
  },
  optimal_cartons_per_40hc: {
    id: 'optimal_cartons_per_40hc',
    header: 'Cartones Óptimos 40HC',
    format: (_, row) => numberToFixed2(row.optimal_cartons_per_40hc)
  },
  optimal_pieces_per_40hc: {
    id: 'optimal_pieces_per_40hc',
    header: 'Piezas Óptimas 40HC',
    format: (_, row) => numberToFixed2(row.optimal_pieces_per_40hc)
  },

  // Optimización de Contenedores 45HC
  confirmed_carton_per_45hc: {
    id: 'confirmed_carton_per_45hc',
    header: 'Cartones Confirmados por 45HC',
    format: (_, row) => numberToString(row.confirmed_carton_per_45hc)
  },
  calculated_cartons_45hc_per_volume: {
    id: 'calculated_cartons_45hc_per_volume',
    header: 'Cartones Calculados 45HC (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_cartons_45hc_per_volume)
  },
  calculated_case_pack_45hc_per_volume: {
    id: 'calculated_case_pack_45hc_per_volume',
    header: 'Case Pack Calculado 45HC (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_case_pack_45hc_per_volume)
  },
  optimal_cartons_per_45hc: {
    id: 'optimal_cartons_per_45hc',
    header: 'Cartones Óptimos 45HC',
    format: (_, row) => numberToFixed2(row.optimal_cartons_per_45hc)
  },
  optimal_pieces_per_45hc: {
    id: 'optimal_pieces_per_45hc',
    header: 'Piezas Óptimas 45HC',
    format: (_, row) => numberToFixed2(row.optimal_pieces_per_45hc)
  },

  // Optimización de Contenedores 40STD
  confirmed_carton_per_40std: {
    id: 'confirmed_carton_per_40std',
    header: 'Cartones Confirmados por 40STD',
    format: (_, row) => numberToString(row.confirmed_carton_per_40std)
  },
  calculated_cartons_40std_per_volume: {
    id: 'calculated_cartons_40std_per_volume',
    header: 'Cartones Calculados 40STD (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_cartons_40std_per_volume)
  },
  calculated_case_pack_40std_per_volume: {
    id: 'calculated_case_pack_40std_per_volume',
    header: 'Case Pack Calculado 40STD (Vol.)',
    format: (_, row) =>
      numberToFixed2(row.calculated_case_pack_40std_per_volume)
  },
  optimal_cartons_per_40std: {
    id: 'optimal_cartons_per_40std',
    header: 'Cartones Óptimos 40STD',
    format: (_, row) => numberToFixed2(row.optimal_cartons_per_40std)
  },
  optimal_pieces_per_40std: {
    id: 'optimal_pieces_per_40std',
    header: 'Piezas Óptimas 40STD',
    format: (_, row) => numberToFixed2(row.optimal_pieces_per_40std)
  },

  // Optimización de Contenedores 20STD
  confirmed_carton_per_20std: {
    id: 'confirmed_carton_per_20std',
    header: 'Cartones Confirmados por 20STD',
    format: (_, row) => numberToString(row.confirmed_carton_per_20std)
  },
  calculated_cartons_20std_per_volume: {
    id: 'calculated_cartons_20std_per_volume',
    header: 'Cartones Calculados 20STD (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_cartons_20std_per_volume)
  },
  calculated_case_pack_20std_per_volume: {
    id: 'calculated_case_pack_20std_per_volume',
    header: 'Case Pack Calculado 20STD (Vol.)',
    format: (_, row) =>
      numberToFixed2(row.calculated_case_pack_20std_per_volume)
  },
  optimal_cartons_per_20std: {
    id: 'optimal_cartons_per_20std',
    header: 'Cartones Óptimos 20STD',
    format: (_, row) => numberToFixed2(row.optimal_cartons_per_20std)
  },
  optimal_pieces_per_20std: {
    id: 'optimal_pieces_per_20std',
    header: 'Piezas Óptimas 20STD',
    format: (_, row) => numberToFixed2(row.optimal_pieces_per_20std)
  },

  // Optimización de Contenedores 53FT
  confirmed_carton_per_53ft: {
    id: 'confirmed_carton_per_53ft',
    header: 'Cartones Confirmados por 53FT',
    format: (_, row) => numberToString(row.confirmed_carton_per_53ft)
  },
  calculated_cartons_53ft_per_volume: {
    id: 'calculated_cartons_53ft_per_volume',
    header: 'Cartones Calculados 53FT (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_cartons_53ft_per_volume)
  },
  calculated_case_pack_53ft_per_volume: {
    id: 'calculated_case_pack_53ft_per_volume',
    header: 'Case Pack Calculado 53FT (Vol.)',
    format: (_, row) => numberToFixed2(row.calculated_case_pack_53ft_per_volume)
  },
  optimal_cartons_per_53ft: {
    id: 'optimal_cartons_per_53ft',
    header: 'Cartones Óptimos 53FT',
    format: (_, row) => numberToFixed2(row.optimal_cartons_per_53ft)
  },
  optimal_pieces_per_53ft: {
    id: 'optimal_pieces_per_53ft',
    header: 'Piezas Óptimas 53FT',
    format: (_, row) => numberToFixed2(row.optimal_pieces_per_53ft)
  },

  // Costos Logísticos
  logistic_cost_40hc: {
    id: 'logistic_cost_40hc',
    header: 'Costo Logístico 40HC',
    format: (_, row) => numberToFixed2(row.logistic_cost_40hc)
  },
  logistic_cost_45hc: {
    id: 'logistic_cost_45hc',
    header: 'Costo Logístico 45HC',
    format: (_, row) => numberToFixed2(row.logistic_cost_45hc)
  },
  logistic_cost_40std: {
    id: 'logistic_cost_40std',
    header: 'Costo Logístico 40STD',
    format: (_, row) => numberToFixed2(row.logistic_cost_40std)
  },
  logistic_cost_20std: {
    id: 'logistic_cost_20std',
    header: 'Costo Logístico 20STD',
    format: (_, row) => numberToFixed2(row.logistic_cost_20std)
  },
  logistic_cost_53ft: {
    id: 'logistic_cost_53ft',
    header: 'Costo Logístico 53FT',
    format: (_, row) => numberToFixed2(row.logistic_cost_53ft)
  },

  // Costos Aterrizados
  landed_cost_40hc: {
    id: 'landed_cost_40hc',
    header: 'Costo Aterrizado 40HC',
    format: (_, row) => numberToFixed2(row.landed_cost_40hc)
  },
  landed_cost_45hc: {
    id: 'landed_cost_45hc',
    header: 'Costo Aterrizado 45HC',
    format: (_, row) => numberToFixed2(row.landed_cost_45hc)
  },
  landed_cost_40std: {
    id: 'landed_cost_40std',
    header: 'Costo Aterrizado 40STD',
    format: (_, row) => numberToFixed2(row.landed_cost_40std)
  },
  landed_cost_20std: {
    id: 'landed_cost_20std',
    header: 'Costo Aterrizado 20STD',
    format: (_, row) => numberToFixed2(row.landed_cost_20std)
  },
  landed_cost_53ft: {
    id: 'landed_cost_53ft',
    header: 'Costo Aterrizado 53FT',
    format: (_, row) => numberToFixed2(row.landed_cost_53ft)
  },

  // Imagen y Costo Promedio
  image_path: {
    id: 'image_path',
    header: 'Ruta de Imagen',
    // Configuración para mostrar la imagen en Excel si el campo es una URL
    image: {
      getUrl: (row) => row.image_path,
      width: 100,
      height: 100
    }
  },
  average_cost: {
    id: 'average_cost',
    header: 'Costo Promedio',
    format: (_, row) =>
      typeof row.average_cost === 'number'
        ? row.average_cost /* .toFixed(2) */
        : row.average_cost || ''
  },

  // Inventario
  inventory_today: {
    id: 'inventory_today',
    header: 'Inventario Hoy',
    format: (_, row) => numberToFixed2(row.inventory_today)
  },
  inventory_today_7: {
    id: 'inventory_today_7',
    header: 'Inventario Hoy + 7',
    format: (_, row) => numberToFixed2(row.inventory_today_7)
  },
  inventory_today_14: {
    id: 'inventory_today_14',
    header: 'Inventario Hoy + 14',
    format: (_, row) => numberToFixed2(row.inventory_today_14)
  },
  inventory_today_21: {
    id: 'inventory_today_21',
    header: 'Inventario Hoy + 21',
    format: (_, row) => numberToFixed2(row.inventory_today_21)
  },
  inventory_today_49: {
    id: 'inventory_today_49',
    header: 'Inventario Hoy + 49',
    format: (_, row) => numberToFixed2(row.inventory_today_49)
  },
  inventory_today_77: {
    id: 'inventory_today_77',
    header: 'Inventario Hoy + 77',
    format: (_, row) => numberToFixed2(row.inventory_today_77)
  },
  inventory_today_105: {
    id: 'inventory_today_105',
    header: 'Inventario Hoy + 105',
    format: (_, row) => numberToFixed2(row.inventory_today_105)
  }
};

export const downloadProducts = authActionClient
  .metadata({ actionName: 'downloadProducts' })
  .inputSchema(downloadProductsViewSchema)
  .action(async ({ parsedInput }) => {
    const { columns, ids, search, category, sortBy, sortDirection } =
      parsedInput;

    // 1. Obtener los datos usando la función adaptada (getProductViews)
    // Asegúrate de que esta función acepte los mismos parámetros de filtro y paginación
    const { products } = await getProductsView({
      page: 1,
      limit: 10000, // Límite alto para descarga
      search,
      category, // Asume que 'category' es un campo relevante para filtrar
      sortBy,
      sortDirection,
      ids,
      columns // Pasar las columnas para optimizar la consulta si es posible
    });

    // 2. Mapear las columnas seleccionadas a sus configuraciones
    // Nota: El tipo de 'columns' en 'parsedInput' debe coincidir con 'keyof ProductView'
    const columnConfigs: ExcelColumnConfig<ProductsViewTable>[] =
      (columns as (keyof ProductsViewTable)[])
        ?.map((col) => COLUMN_CONFIGS[col])
        .filter(
          (config): config is ExcelColumnConfig<ProductsViewTable> => !!config
        ) ?? [];

    // Si no se seleccionaron columnas, puedes optar por descargar todas o un conjunto predeterminado
    const finalColumnConfigs =
      columnConfigs.length > 0
        ? columnConfigs
        : Object.values(COLUMN_CONFIGS).slice(0, 10); // Ejemplo: Descargar las primeras 10 por defecto

    // 3. Crear el archivo Excel
    const base64 = await createExcelBase64({
      sheetName: 'ProductView',
      columns: finalColumnConfigs,
      data: products
    });

    return {
      base64,
      filename: 'product_view.xlsx',
      mimeType: EXCEL_DEFAULT_MIME_TYPE
    };
  });
