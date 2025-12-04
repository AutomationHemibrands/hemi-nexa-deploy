DROP TABLE IF EXISTS int.common_cpap;
SELECT 
    LOWER(factory_mold) AS mold_key,
    case_pack,
    MIN(carton_per_american_pallet) AS carton_per_american_pallet
INTO int.common_cpap
FROM dev.product
WHERE factory_mold IS NOT NULL
  AND carton_per_american_pallet IS NOT NULL
  AND status = 'ACTIVE'
GROUP BY LOWER(factory_mold), case_pack;

DROP TABLE IF EXISTS int.calc_estimated_cpap;
SELECT 
    p.tech_sku_id,
    FLOOR(48.0 / bd.box_length_in) * FLOOR(40.0 / bd.box_width_in)  AS ti_op1,
    FLOOR(48.0 / bd.box_width_in)  * FLOOR(40.0 / bd.box_length_in) AS ti_op2,
    CASE 
        WHEN FLOOR(84.0 / bd.box_height_in) * bd.box_height_in > 84.0 
            THEN FLOOR(84.0 / bd.box_height_in)
        ELSE CEIL(84.0 / bd.box_height_in) 
    END AS hi
INTO int.calc_estimated_cpap
FROM dev.product p
LEFT JOIN int.calc_box_dims bd
  ON bd.tech_sku_id = p.tech_sku_id;

DROP TABLE IF EXISTS int.estimated_optimal_cpap_dims_restriction;
SELECT
    p.tech_sku_id,
    CASE 
        WHEN (est.ti_op1 * est.hi) > (est.ti_op2 * est.hi)
            THEN est.ti_op1 * est.hi
        ELSE est.ti_op2 * est.hi
    END AS optimal_carton_per_pallet
INTO int.estimated_optimal_cpap_dims_restriction
FROM dev.product p
LEFT JOIN int.calc_estimated_cpap est
  ON est.tech_sku_id = p.tech_sku_id;

DROP TABLE IF EXISTS int.estimated_optimal_cpap;

CREATE TABLE int.estimated_optimal_cpap AS
SELECT 
    p.hemicode,
    p.tech_sku_id,
    CASE 
        WHEN (bd.carton_weight_lb * op.optimal_carton_per_pallet * 30) >= 29000 
            THEN ROUND(((29000.0 / bd.carton_weight_lb) / 30.0)::numeric, 0)
        ELSE op.optimal_carton_per_pallet
    END AS optimal_carton_per_pallet
FROM dev.product p
LEFT JOIN int.calc_box_dims bd
  ON bd.tech_sku_id = p.tech_sku_id 
LEFT JOIN int.estimated_optimal_cpap_dims_restriction op
  ON op.tech_sku_id = p.tech_sku_id;


/* CREATE INDEX idx_common_cpap_mold_casepack
    ON int.common_cpap (mold_key, case_pack);

CREATE INDEX idx_calc_estimated_cpap_sku
    ON int.calc_estimated_cpap (tech_sku_id);

CREATE INDEX idx_estimated_opt_cpap_dims_rest_sku
    ON int.estimated_optimal_cpap_dims_restriction (tech_sku_id);

CREATE INDEX idx_estimated_optimal_cpap_sku
    ON int.estimated_optimal_cpap (tech_sku_id);

-- Opcional según uso
CREATE INDEX idx_estimated_optimal_cpap_hemicode
    ON int.estimated_optimal_cpap (hemicode); */
