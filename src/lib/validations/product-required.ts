export type ProductStatus = 'PROJECT' | 'ACTIVE' | 'INACTIVE';

export const REQUIRED_FIELDS: Record<ProductStatus, string[]> = {
  PROJECT: [
    'origin_country',
    'vendor',
    'factory_name',
    'brand_name',
    'super_category',
    'category',
    'sub_category',
    'consumer_use',
    'season',
    'raw_material',
    'finishing',
    'packing',
    'description',
    'pieces_per_unit',
    'case_pack',
    'hts_category',
    'loading_type',
    'notes',
    'hemicode',
    'factory_mold'
  ],

  ACTIVE: [
    'origin_country',
    'vendor',
    'factory_name',
    'brand_name',
    'super_category',
    'category',
    'sub_category',
    'consumer_use',
    'season',
    'raw_material',
    'finishing',
    'packing',
    'description',
    'pieces_per_unit',
    'case_pack',
    'hts_category',
    'loading_type',
    'notes',
    'hemicode',
    'factory_mold'
  ],

  INACTIVE: [
    'origin_country',
    'vendor',
    'factory_name',
    'brand_name',
    'super_category',
    'category',
    'raw_material',
    'packing',
    'description',
    'pieces_per_unit',
    'case_pack',
    'loading_type',
    'hemicode'
  ]
};
