import { NewProductsViewTable } from '@/db/schema';
/* import { generatePhotoUrl } from './products';  */
import { validateProduct } from './product-validations';

export interface ProductViewInput {
  tech_sku_id: number;
  hemicode: string | null;
  status: string | null;

  image_path: string | null;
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
  fob_current_cost_start_date: string | null; // Viene como string del formulario
  fob_current_cost_update_commentary: string | null;

  exw_current_cost_value: number | null;
  exw_current_cost_start_date: string | null;
  exw_current_cost_update_commentary: string | null;

  ddp_current_cost_value: number | null;
  ddp_current_cost_start_date: string | null;
  ddp_current_cost_update_commentary: string | null;

  cnf_diff_current_cost_value: number | null;
  cnf_diff_current_cost_start_date: string | null;
  cnf_diff_current_cost_update_commentary: string | null;

  cnf_current_cost_value: number | null;
  cnf_current_cost_start_date: string | null;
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

  average_cost: string | null;

  inventory_today: number | null;
  inventory_today_7: number | null;
  inventory_today_14: number | null;
  inventory_today_21: number | null;
  inventory_today_49: number | null;
  inventory_today_77: number | null;
  inventory_today_105: number | null;
}

// Convierte un valor de fecha/timestamp (que viene como string del form) a un objeto Date o null.
const dateOrNull = (value: string | null | undefined): Date | null => {
  if (typeof value === 'string' && value.trim() !== '') {
    const date = new Date(value);
    // Verificar si la fecha es válida antes de devolverla
    return isNaN(date.getTime()) ? null : date;
  }
  return null;
};

// Función central de la fábrica: transforma el input de Zod/Formulario a la estructura de Drizzle.
export function createProductData(
  input: ProductViewInput
  /* userId: string */
): NewProductsViewTable {
  validateProduct(input);

  /* const now = new Date(); */

  // la foto se debe adaptar al campo de la foto real
  /* const photoUrl = generatePhotoUrl(input.label); // Asumo que genera la URL de la imagen */

  return {
    tech_sku_id: input.tech_sku_id,
    status: input.status || 'Pending',

    // Bools
    image_in_process: input.image_in_process || false,
    pre_price: input.pre_price || false,

    // Campos de texto
    hemicode: input.hemicode,
    factory_code: input.factory_code,
    factory_mold: input.factory_mold,
    item_upc: input.item_upc,
    case_upc: input.case_upc,
    vendor: input.vendor,
    brand_name: input.brand_name,
    origin_country: input.origin_country,
    factory_name: input.factory_name,
    description: input.description,
    short_description: input.short_description,
    super_category: input.super_category,
    category: input.category,
    sub_category: input.sub_category,
    consumer_use: input.consumer_use,
    set_collection: input.set_collection,
    product_collection: input.product_collection,
    process_type: input.process_type,
    season: input.season,
    color_family: input.color_family,
    color_description: input.color_description,
    pantone_code: input.pantone_code,
    tosaf_code: input.tosaf_code,
    raw_material: input.raw_material,
    finishing: input.finishing,
    shipping_pack: input.shipping_pack,
    label: input.label,
    packing: input.packing,
    product_or_kit: input.product_or_kit,
    notes: input.notes,
    loading_type: input.loading_type,
    hts_code: input.hts_code,
    hts_type: input.hts_type,
    hts_product_subtype: input.hts_product_subtype,
    fob_current_cost_update_commentary:
      input.fob_current_cost_update_commentary,
    exw_current_cost_update_commentary:
      input.exw_current_cost_update_commentary,
    ddp_current_cost_update_commentary:
      input.ddp_current_cost_update_commentary,
    cnf_diff_current_cost_update_commentary:
      input.cnf_diff_current_cost_update_commentary,
    cnf_current_cost_update_commentary:
      input.cnf_current_cost_update_commentary,
    polybag_pallet_type: input.polybag_pallet_type,

    // CAMPOS NUMÉRICOS (integer, real, numeric)
    pieces_per_unit: input.pieces_per_unit,
    case_pack: input.case_pack,
    pieces_per_carton: input.pieces_per_carton,
    carton_per_american_pallet: input.carton_per_american_pallet,
    estimated_carton_per_american_pallet:
      input.estimated_carton_per_american_pallet,
    ti: input.ti,
    hi: input.hi,
    product_length_mm: input.product_length_mm,
    product_height_mm: input.product_height_mm,
    product_width_mm: input.product_width_mm,
    product_weight_kg: input.product_weight_kg,
    product_volume_ml: input.product_volume_ml,
    product_length_in: input.product_length_in,
    product_height_in: input.product_height_in,
    product_width_in: input.product_width_in,
    product_weight_lb: input.product_weight_lb,
    product_volume_oz: input.product_volume_oz,
    set_length_mm: input.set_length_mm,
    set_height_mm: input.set_height_mm,
    set_width_mm: input.set_width_mm,
    set_weight_kg: input.set_weight_kg,
    set_weight_lb: input.set_weight_lb,
    set_length_in: input.set_length_in,
    set_height_in: input.set_height_in,
    set_width_in: input.set_width_in,
    box_length_mm: input.box_length_mm,
    box_height_mm: input.box_height_mm,
    box_width_mm: input.box_width_mm,
    carton_weight_kg: input.carton_weight_kg,
    box_length_in: input.box_length_in,
    box_height_in: input.box_height_in,
    box_width_in: input.box_width_in,
    carton_weight_lb: input.carton_weight_lb,
    pieces_per_polybag: input.pieces_per_polybag,
    polybag_per_pallet: input.polybag_per_pallet,
    polybag_product_pallets_per_40hc: input.polybag_product_pallets_per_40hc,
    polybag_product_pallets_per_45hc: input.polybag_product_pallets_per_45hc,
    polybag_product_pallets_per_40std: input.polybag_product_pallets_per_40std,
    polybag_product_pallets_per_20std: input.polybag_product_pallets_per_20std,
    polybag_product_pallets_per_53ft: input.polybag_product_pallets_per_53ft,
    polybag_length_mm: input.polybag_length_mm,
    polybag_width_mm: input.polybag_width_mm,
    polybag_height_mm: input.polybag_height_mm,
    polybag_length_in: input.polybag_length_in,
    polybag_width_in: input.polybag_width_in,
    polybag_height_in: input.polybag_height_in,
    polybag_to_case_length_mm: input.polybag_to_case_length_mm,
    polybag_to_case_width_mm: input.polybag_to_case_width_mm,
    polybag_to_case_height_mm: input.polybag_to_case_height_mm,
    polybag_to_case_length_in: input.polybag_to_case_length_in,
    polybag_to_case_width_in: input.polybag_to_case_width_in,
    polybag_to_case_height_in: input.polybag_to_case_height_in,
    case_cbm: input.case_cbm,
    cbm_const: input.cbm_const,
    case_cft: input.case_cft,
    stacked_pallets: input.stacked_pallets,
    receiving_carton_per_pallet: input.receiving_carton_per_pallet,
    hts_duty: input.hts_duty,
    fob_current_cost_value: input.fob_current_cost_value,
    exw_current_cost_value: input.exw_current_cost_value,
    ddp_current_cost_value: input.ddp_current_cost_value,
    cnf_diff_current_cost_value: input.cnf_diff_current_cost_value,
    cnf_current_cost_value: input.cnf_current_cost_value,
    mrsp: input.mrsp,
    commission_percentage: input.commission_percentage,
    commission_amount: input.commission_amount,
    duty_percentage: input.duty_percentage,
    fixed_duty_per_piece: input.fixed_duty_per_piece,
    duty_cost: input.duty_cost,
    tariff: input.tariff,
    max_carton_per_weight: input.max_carton_per_weight,
    max_case_pack_per_weight: input.max_case_pack_per_weight,
    confirmed_carton_per_40hc: input.confirmed_carton_per_40hc,
    calculated_cartons_40hc_per_volume:
      input.calculated_cartons_40hc_per_volume,
    calculated_case_pack_40hc_per_volume:
      input.calculated_case_pack_40hc_per_volume,
    optimal_cartons_per_40hc: input.optimal_cartons_per_40hc,
    optimal_pieces_per_40hc: input.optimal_pieces_per_40hc,
    confirmed_carton_per_45hc: input.confirmed_carton_per_45hc,
    calculated_cartons_45hc_per_volume:
      input.calculated_cartons_45hc_per_volume,
    calculated_case_pack_45hc_per_volume:
      input.calculated_case_pack_45hc_per_volume,
    optimal_cartons_per_45hc: input.optimal_cartons_per_45hc,
    optimal_pieces_per_45hc: input.optimal_pieces_per_45hc,
    confirmed_carton_per_40std: input.confirmed_carton_per_40std,
    calculated_cartons_40std_per_volume:
      input.calculated_cartons_40std_per_volume,
    calculated_case_pack_40std_per_volume:
      input.calculated_case_pack_40std_per_volume,
    optimal_cartons_per_40std: input.optimal_cartons_per_40std,
    optimal_pieces_per_40std: input.optimal_pieces_per_40std,
    confirmed_carton_per_20std: input.confirmed_carton_per_20std,
    calculated_cartons_20std_per_volume:
      input.calculated_cartons_20std_per_volume,
    calculated_case_pack_20std_per_volume:
      input.calculated_case_pack_20std_per_volume,
    optimal_cartons_per_20std: input.optimal_cartons_per_20std,
    optimal_pieces_per_20std: input.optimal_pieces_per_20std,
    confirmed_carton_per_53ft: input.confirmed_carton_per_53ft,
    calculated_cartons_53ft_per_volume:
      input.calculated_cartons_53ft_per_volume,
    calculated_case_pack_53ft_per_volume:
      input.calculated_case_pack_53ft_per_volume,
    optimal_cartons_per_53ft: input.optimal_cartons_per_53ft,
    optimal_pieces_per_53ft: input.optimal_pieces_per_53ft,
    logistic_cost_40hc: input.logistic_cost_40hc,
    logistic_cost_45hc: input.logistic_cost_45hc,
    logistic_cost_40std: input.logistic_cost_40std,
    logistic_cost_20std: input.logistic_cost_20std,
    logistic_cost_53ft: input.logistic_cost_53ft,
    landed_cost_40hc: input.landed_cost_40hc,
    landed_cost_45hc: input.landed_cost_45hc,
    landed_cost_40std: input.landed_cost_40std,
    landed_cost_20std: input.landed_cost_20std,
    landed_cost_53ft: input.landed_cost_53ft,
    average_cost: input.average_cost,
    inventory_today: input.inventory_today,
    inventory_today_7: input.inventory_today_7,
    inventory_today_14: input.inventory_today_14,
    inventory_today_21: input.inventory_today_21,
    inventory_today_49: input.inventory_today_49,
    inventory_today_77: input.inventory_today_77,
    inventory_today_105: input.inventory_today_105,

    // CAMPOS DE FECHA (timestamp)
    fob_current_cost_start_date: dateOrNull(input.fob_current_cost_start_date),
    exw_current_cost_start_date: dateOrNull(input.exw_current_cost_start_date),
    ddp_current_cost_start_date: dateOrNull(input.ddp_current_cost_start_date),
    cnf_diff_current_cost_start_date: dateOrNull(
      input.cnf_diff_current_cost_start_date
    ),
    cnf_current_cost_start_date: dateOrNull(input.cnf_current_cost_start_date)
  };
}

export function createManyProductData(
  inputs: ProductViewInput[]
  /* userId: string */
): NewProductsViewTable[] {
  return inputs.map((input) => createProductData(input /* userId */));
}
