import * as z from 'zod';

// Constantes de validación de archivos
const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp'
];

// --- Definición del Zod Schema ---
export const addProductsViewSchema = z.object({
  // ----------------------------------------------------
  // CAMPOS DE CONTROL Y ARCHIVO (IMAGEN)
  // ----------------------------------------------------
  image: z
    .any()
    .optional()
    .refine((files) => !files || files?.length == 1, 'Image is required.')
    .refine(
      (files) => !files || files?.[0]?.size <= MAX_FILE_SIZE,
      `Max file size is 5MB.`
    )
    .refine(
      (files) => !files || ACCEPTED_IMAGE_TYPES.includes(files?.[0]?.type),
      '.jpg, .jpeg, .png and .webp files are accepted.'
    ),

  // Nota: El image_path se suele generar después de subir el 'image' (file)
  image_path: z.string().nullable().optional(),

  // ----------------------------------------------------
  // CAMPOS PRINCIPALES Y DE TEXTO (varchar)
  // ----------------------------------------------------
  name: z.string().min(2, {
    message: 'Product name must be at least 2 characters.'
  }),
  category: z.string().nullable().optional(),
  description: z
    .string()
    .min(10, {
      message: 'Description must be at least 10 characters.'
    })
    .nullable()
    .optional(), // Lo hacemos opcional/nulo ya que la longitud es un mínimo

  hemicode: z.string().nullable().optional(),
  status: z.string().nullable().optional(),
  factory_code: z.string().nullable().optional(),
  factory_mold: z.string().nullable().optional(),
  item_upc: z.string().nullable().optional(),
  case_upc: z.string().nullable().optional(),
  vendor: z.string().nullable().optional(),
  brand_name: z.string().nullable().optional(),
  origin_country: z.string().nullable().optional(),
  factory_name: z.string().nullable().optional(),
  short_description: z.string().nullable().optional(),
  super_category: z.string().nullable().optional(),
  sub_category: z.string().nullable().optional(),
  consumer_use: z.string().nullable().optional(),
  set_collection: z.string().nullable().optional(),
  product_collection: z.string().nullable().optional(),
  process_type: z.string().nullable().optional(),
  season: z.string().nullable().optional(),
  color_family: z.string().nullable().optional(),
  color_description: z.string().nullable().optional(),
  pantone_code: z.string().nullable().optional(),
  tosaf_code: z.string().nullable().optional(),
  raw_material: z.string().nullable().optional(),
  finishing: z.string().nullable().optional(),
  shipping_pack: z.string().nullable().optional(),
  label: z.string().nullable().optional(),
  packing: z.string().nullable().optional(),
  product_or_kit: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
  loading_type: z.string().nullable().optional(),
  hts_code: z.string().nullable().optional(),
  hts_type: z.string().nullable().optional(),
  hts_product_subtype: z.string().nullable().optional(),
  fob_current_cost_update_commentary: z.string().nullable().optional(),
  exw_current_cost_update_commentary: z.string().nullable().optional(),
  ddp_current_cost_update_commentary: z.string().nullable().optional(),
  cnf_diff_current_cost_update_commentary: z.string().nullable().optional(),
  cnf_current_cost_update_commentary: z.string().nullable().optional(),

  // ----------------------------------------------------
  // CAMPOS BOOLEANOS
  // ----------------------------------------------------
  image_in_process: z.boolean().nullable().optional(),
  pre_price: z.boolean().nullable().optional(),

  // ----------------------------------------------------
  // CAMPOS NUMÉRICOS (integer, real, numeric)
  // Usamos z.coerce.number() para convertir strings de input a números
  // ----------------------------------------------------
  price: z.coerce.number().nullable().optional(),
  pieces_per_unit: z.coerce.number().int().nullable().optional(),
  case_pack: z.coerce.number().int().nullable().optional(),
  pieces_per_carton: z.coerce.number().int().nullable().optional(),
  carton_per_american_pallet: z.coerce.number().int().nullable().optional(),
  estimated_carton_per_american_pallet: z.coerce.number().nullable().optional(),

  ti: z.coerce.number().int().nullable().optional(),
  hi: z.coerce.number().int().nullable().optional(),

  product_length_mm: z.coerce.number().nullable().optional(),
  product_height_mm: z.coerce.number().nullable().optional(),
  product_width_mm: z.coerce.number().nullable().optional(),
  product_weight_kg: z.coerce.number().nullable().optional(),
  product_volume_ml: z.coerce.number().nullable().optional(),

  product_length_in: z.coerce.number().nullable().optional(),
  product_height_in: z.coerce.number().nullable().optional(),
  product_width_in: z.coerce.number().nullable().optional(),
  product_weight_lb: z.coerce.number().nullable().optional(),
  product_volume_oz: z.coerce.number().nullable().optional(),

  set_length_mm: z.coerce.number().nullable().optional(),
  set_height_mm: z.coerce.number().nullable().optional(),
  set_width_mm: z.coerce.number().nullable().optional(),
  set_weight_kg: z.coerce.number().nullable().optional(),
  set_weight_lb: z.coerce.number().nullable().optional(),
  set_length_in: z.coerce.number().nullable().optional(),
  set_height_in: z.coerce.number().nullable().optional(),
  set_width_in: z.coerce.number().nullable().optional(),

  box_length_mm: z.coerce.number().nullable().optional(),
  box_height_mm: z.coerce.number().nullable().optional(),
  box_width_mm: z.coerce.number().nullable().optional(),
  carton_weight_kg: z.coerce.number().nullable().optional(),

  box_length_in: z.coerce.number().nullable().optional(),
  box_height_in: z.coerce.number().nullable().optional(),
  box_width_in: z.coerce.number().nullable().optional(),
  carton_weight_lb: z.coerce.number().nullable().optional(),

  pieces_per_polybag: z.coerce.number().int().nullable().optional(),
  polybag_per_pallet: z.coerce.number().int().nullable().optional(),
  polybag_product_pallets_per_40hc: z.coerce
    .number()
    .int()
    .nullable()
    .optional(),
  polybag_product_pallets_per_45hc: z.coerce
    .number()
    .int()
    .nullable()
    .optional(),
  polybag_product_pallets_per_40std: z.coerce
    .number()
    .int()
    .nullable()
    .optional(),
  polybag_product_pallets_per_20std: z.coerce
    .number()
    .int()
    .nullable()
    .optional(),
  polybag_product_pallets_per_53ft: z.coerce
    .number()
    .int()
    .nullable()
    .optional(),

  polybag_length_mm: z.coerce.number().nullable().optional(),
  polybag_width_mm: z.coerce.number().nullable().optional(),
  polybag_height_mm: z.coerce.number().nullable().optional(),
  polybag_length_in: z.coerce.number().nullable().optional(),
  polybag_width_in: z.coerce.number().nullable().optional(),
  polybag_height_in: z.coerce.number().nullable().optional(),

  polybag_to_case_length_mm: z.coerce.number().nullable().optional(),
  polybag_to_case_width_mm: z.coerce.number().nullable().optional(),
  polybag_to_case_height_mm: z.coerce.number().nullable().optional(),
  polybag_to_case_length_in: z.coerce.number().nullable().optional(),
  polybag_to_case_width_in: z.coerce.number().nullable().optional(),
  polybag_to_case_height_in: z.coerce.number().nullable().optional(),

  case_cbm: z.coerce.number().nullable().optional(),
  cbm_const: z.coerce.number().nullable().optional(),
  case_cft: z.coerce.number().nullable().optional(),

  stacked_pallets: z.coerce.number().int().nullable().optional(),
  receiving_carton_per_pallet: z.coerce.number().int().nullable().optional(),

  hts_duty: z.coerce.number().nullable().optional(),

  fob_current_cost_value: z.coerce.number().nullable().optional(),
  exw_current_cost_value: z.coerce.number().nullable().optional(),
  ddp_current_cost_value: z.coerce.number().nullable().optional(),
  cnf_diff_current_cost_value: z.coerce.number().nullable().optional(),
  cnf_current_cost_value: z.coerce.number().nullable().optional(),

  mrsp: z.coerce.number().nullable().optional(),
  commission_percentage: z.coerce.number().nullable().optional(),
  commission_amount: z.coerce.number().nullable().optional(),
  duty_percentage: z.coerce.number().nullable().optional(),
  fixed_duty_per_piece: z.coerce.number().nullable().optional(),
  duty_cost: z.coerce.number().nullable().optional(),
  tariff: z.coerce.number().nullable().optional(),
  max_carton_per_weight: z.coerce.number().nullable().optional(),
  max_case_pack_per_weight: z.coerce.number().nullable().optional(),

  confirmed_carton_per_40hc: z.coerce.number().int().nullable().optional(),
  calculated_cartons_40hc_per_volume: z.coerce.number().nullable().optional(),
  calculated_case_pack_40hc_per_volume: z.coerce.number().nullable().optional(),
  optimal_cartons_per_40hc: z.coerce.number().nullable().optional(),
  optimal_pieces_per_40hc: z.coerce.number().nullable().optional(),

  confirmed_carton_per_45hc: z.coerce.number().int().nullable().optional(),
  calculated_cartons_45hc_per_volume: z.coerce.number().nullable().optional(),
  calculated_case_pack_45hc_per_volume: z.coerce.number().nullable().optional(),
  optimal_cartons_per_45hc: z.coerce.number().nullable().optional(),
  optimal_pieces_per_45hc: z.coerce.number().nullable().optional(),

  confirmed_carton_per_40std: z.coerce.number().int().nullable().optional(),
  calculated_cartons_40std_per_volume: z.coerce.number().nullable().optional(),
  calculated_case_pack_40std_per_volume: z.coerce
    .number()
    .nullable()
    .optional(),
  optimal_cartons_per_40std: z.coerce.number().nullable().optional(),
  optimal_pieces_per_40std: z.coerce.number().nullable().optional(),

  confirmed_carton_per_20std: z.coerce.number().int().nullable().optional(),
  calculated_cartons_20std_per_volume: z.coerce.number().nullable().optional(),
  calculated_case_pack_20std_per_volume: z.coerce
    .number()
    .nullable()
    .optional(),
  optimal_cartons_per_20std: z.coerce.number().nullable().optional(),
  optimal_pieces_per_20std: z.coerce.number().nullable().optional(),

  confirmed_carton_per_53ft: z.coerce.number().int().nullable().optional(),
  calculated_cartons_53ft_per_volume: z.coerce.number().nullable().optional(),
  calculated_case_pack_53ft_per_volume: z.coerce.number().nullable().optional(),
  optimal_cartons_per_53ft: z.coerce.number().nullable().optional(),
  optimal_pieces_per_53ft: z.coerce.number().nullable().optional(),

  logistic_cost_40hc: z.coerce.number().nullable().optional(),
  logistic_cost_45hc: z.coerce.number().nullable().optional(),
  logistic_cost_40std: z.coerce.number().nullable().optional(),
  logistic_cost_20std: z.coerce.number().nullable().optional(),
  logistic_cost_53ft: z.coerce.number().nullable().optional(),

  landed_cost_40hc: z.coerce.number().nullable().optional(),
  landed_cost_45hc: z.coerce.number().nullable().optional(),
  landed_cost_40std: z.coerce.number().nullable().optional(),
  landed_cost_20std: z.coerce.number().nullable().optional(),
  landed_cost_53ft: z.coerce.number().nullable().optional(),

  average_cost: z.string().nullable().optional(), // 'numeric' se trata como string

  inventory_today: z.coerce.number().nullable().optional(),
  inventory_today_7: z.coerce.number().nullable().optional(),
  inventory_today_14: z.coerce.number().nullable().optional(),
  inventory_today_21: z.coerce.number().nullable().optional(),
  inventory_today_49: z.coerce.number().nullable().optional(),
  inventory_today_77: z.coerce.number().nullable().optional(),
  inventory_today_105: z.coerce.number().nullable().optional(),

  // ----------------------------------------------------
  // CAMPOS DE FECHA (timestamp)
  // Usamos z.string() o z.date() para entradas, dependiendo del componente de form.
  // Aquí usamos string, asumiendo que createProductData lo parseará a Date.
  // ----------------------------------------------------
  fob_current_cost_start_date: z.string().nullable().optional(),
  exw_current_cost_start_date: z.string().nullable().optional(),
  ddp_current_cost_start_date: z.string().nullable().optional(),
  cnf_diff_current_cost_start_date: z.string().nullable().optional(),
  cnf_current_cost_start_date: z.string().nullable().optional()
});

export type AddProductsViewSchema = z.infer<typeof addProductsViewSchema>;
