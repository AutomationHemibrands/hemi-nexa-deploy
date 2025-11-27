import * as z from 'zod';

export const updateProductSchema = z.object({
  tech_sku_id: z.coerce.number(),

  hts_category: z.string().optional().nullable(),
  hemicode: z.string().optional().nullable(),
  status: z.string(),
  factory_code: z.string().optional().nullable(),
  factory_mold: z.string().optional().nullable(),
  item_upc: z.string().optional().nullable(),
  case_upc: z.string().optional().nullable(),
  origin_country: z.string(),
  vendor: z.string(),
  brand_name: z.string(),
  factory_name: z.string(),
  description: z.string(),
  short_description: z.string().optional().nullable(),

  super_category: z.string(),
  category: z.string(),
  sub_category: z.string().optional().nullable(),
  consumer_use: z.string().optional().nullable(),
  set_collection: z.string().optional().nullable(),
  product_collection: z.string().optional().nullable(),
  process_type: z.string().optional().nullable(),
  season: z.string().optional().nullable(),

  color_family: z.string().optional().nullable(),
  color_description: z.string().optional().nullable(),
  tosaf_code: z.string().optional().nullable(),
  pantone_code: z.string().optional().nullable(),

  raw_material: z.string().optional().nullable(),
  finishing: z.string().optional().nullable(),
  packing: z.string(),
  shipping_pack: z.string().optional().nullable(),
  label: z.string().optional().nullable(),

  pieces_per_unit: z.coerce.number(),
  case_pack: z.coerce.number(),

  receiving_carton_per_pallet: z.coerce.number().optional().nullable(),
  ti: z.coerce.number().optional().nullable(),
  hi: z.coerce.number().optional().nullable(),

  fob: z.coerce.number().optional().nullable(),
  exw: z.coerce.number().optional().nullable(),
  cnf: z.coerce.number().optional().nullable(),
  ddp: z.coerce.number().optional().nullable(),

  product_length_mm: z.coerce.number().optional().nullable(),
  product_width_mm: z.coerce.number().optional().nullable(),
  product_height_mm: z.coerce.number().optional().nullable(),
  product_weight_kg: z.coerce.number().optional().nullable(),
  product_volume_ml: z.coerce.number().optional().nullable(),

  box_length_mm: z.coerce.number().optional().nullable(),
  box_width_mm: z.coerce.number().optional().nullable(),
  box_height_mm: z.coerce.number().optional().nullable(),

  pieces_per_polybag: z.coerce.number().optional().nullable(),
  polybag_per_pallet: z.coerce.number().optional().nullable(),
  carton_weight_kg: z.coerce.number().optional().nullable(),

  vendor_pallet_lenght: z.coerce.number().optional().nullable(),
  vendor_pallet_width: z.coerce.number().optional().nullable(),

  commission_percentage: z.coerce.number().optional().nullable(),
  stacked_pallets: z.coerce.number().optional().nullable(),

  pre_price: z.boolean().optional().nullable(),
  carton_per_american_pallet: z.coerce.number().optional().nullable(),
  cnf_diff: z.coerce.number().optional().nullable(),

  loading_type: z.string().optional().nullable(),
  hts_product_subtype: z.string().optional().nullable(),

  polybag_to_case_length_mm: z.coerce.number().optional().nullable(),
  polybag_to_case_width_mm: z.coerce.number().optional().nullable(),
  polybag_to_case_height_mm: z.coerce.number().optional().nullable(),

  polybag_product_pallets_per_40hc: z.coerce.number().optional().nullable(),
  polybag_length_mm: z.coerce.number().optional().nullable(),
  polybag_width_mm: z.coerce.number().optional().nullable(),
  polybag_height_mm: z.coerce.number().optional().nullable(),

  set_length_mm: z.coerce.number().optional().nullable(),
  set_width_mm: z.coerce.number().optional().nullable(),
  set_height_mm: z.coerce.number().optional().nullable(),

  notes: z.string().optional().nullable(),

  polybag_product_pallets_per_53ft: z.coerce.number().optional().nullable(),
  polybag_pallet_type: z.string().optional().nullable(),

  mrsp: z.coerce.number().optional().nullable(),
  cbm_const: z.coerce.number(),
  product_or_kit: z.string(),

  confirmed_carton_per_40hc: z.coerce.number().optional().nullable(),
  confirmed_carton_per_45hc: z.coerce.number().optional().nullable(),
  confirmed_carton_per_40std: z.coerce.number().optional().nullable(),
  confirmed_carton_per_20std: z.coerce.number().optional().nullable(),
  confirmed_carton_per_53ft: z.coerce.number().optional().nullable(),

  project_id: z.string().optional().nullable(),
  set_weight_kg: z.coerce.number().optional().nullable(),

  image_in_process: z.boolean(),

  vendor_pallet_height: z.coerce.number().optional().nullable(),

  polybag_product_pallets_per_45hc: z.coerce.number().optional().nullable(),
  polybag_product_pallets_per_40std: z.coerce.number().optional().nullable(),
  polybag_product_pallets_per_20std: z.coerce.number().optional().nullable()
});

export type UpdateProductSchema = z.infer<typeof updateProductSchema>;
