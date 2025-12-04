DROP TABLE IF EXISTS int.hts_fixed;
SELECT *
INTO int.hts_fixed
FROM dev.hts_codes
WHERE LOWER(type) = 'fixed';

DROP TABLE IF EXISTS int.hts_cost;
SELECT *
INTO int.hts_cost
FROM dev.hts_codes
WHERE LOWER(type) = 'cost';

DROP TABLE IF EXISTS int.hts_volume;
SELECT *
INTO int.hts_volume
FROM dev.hts_codes
WHERE LOWER(type) = 'volume';

DROP TABLE IF EXISTS int.product_hts_candidates;
SELECT 
  p.tech_sku_id,    
  COALESCE(hsf.hts_code, hcs.hts_code, hvs.hts_code)        AS hts_code,
  COALESCE(hsf.duty,     hcs.duty,     hvs.duty)            AS hts_duty,
  COALESCE(hsf.type,     hcs.type,     hvs.type)            AS hts_type,
  COALESCE(hsf.hts_product_subtype, hcs.hts_product_subtype, hvs.hts_product_subtype) AS hts_product_subtype,
  COALESCE(hsf.fixed_duty_per_piece, hcs.fixed_duty_per_piece, hvs.fixed_duty_per_piece) AS fixed_duty_per_piece,
  ROW_NUMBER() OVER (
      PARTITION BY p.tech_sku_id
      ORDER BY  CASE 
          WHEN hsf.hts_code IS NOT NULL THEN 1
          WHEN hcs.hts_code IS NOT NULL THEN 2
          WHEN hvs.hts_code IS NOT NULL THEN 3
          ELSE 4
      END
  ) AS row_number
INTO int.product_hts_candidates
FROM dev.product p
LEFT JOIN int.hts_fixed hsf 
    ON hsf.hts_category = p.hts_category
    AND hsf.hts_product_subtype = p.hts_product_subtype
LEFT JOIN int.hts_cost hcs 
    ON hcs.hts_category = p.hts_category
    AND hcs.hts_product_subtype = p.hts_product_subtype
    AND p.fob IS NOT NULL
    AND (p.fob > hcs.min_value AND p.fob <= hcs.max_value)
LEFT JOIN int.hts_volume  hvs 
    ON hvs.hts_category = p.hts_category
    AND hvs.hts_product_subtype = p.hts_product_subtype
    AND p.product_volume_ml IS NOT NULL
    AND (p.product_volume_ml > hvs.min_value AND p.product_volume_ml <= hvs.max_value);

DROP TABLE IF EXISTS int.product_hts;
SELECT
    tech_sku_id,
    hts_code,
    hts_duty,
    hts_type,
    hts_product_subtype,
    fixed_duty_per_piece
INTO int.product_hts
FROM int.product_hts_candidates
WHERE row_number = 1;

/* -- hts_fixed
CREATE INDEX idx_hts_fixed_cat_sub
    ON int.hts_fixed (hts_category, hts_product_subtype);

-- hts_cost
CREATE INDEX idx_hts_cost_cat_sub_range
    ON int.hts_cost (hts_category, hts_product_subtype, min_value, max_value);

-- hts_volume
CREATE INDEX idx_hts_volume_cat_sub_range
    ON int.hts_volume (hts_category, hts_product_subtype, min_value, max_value);

-- product_hts_candidates
CREATE INDEX idx_hts_candidates_rn_sku
    ON int.product_hts_candidates (row_number, tech_sku_id);

-- product_hts
CREATE INDEX idx_product_hts_sku
    ON int.product_hts (tech_sku_id); */
