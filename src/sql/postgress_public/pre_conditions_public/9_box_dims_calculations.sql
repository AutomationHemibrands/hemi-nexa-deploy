DROP TABLE IF EXISTS int.calc_box_dims;
SELECT
    p.tech_sku_id,
    p.box_length_mm / 25.4 AS box_length_in,
    p.box_height_mm / 25.4 AS box_height_in,
    p.box_width_mm  / 25.4 AS box_width_in,
    p.carton_weight_kg * 2.204 AS carton_weight_lb,
    ((p.box_height_mm / 1000) * (p.box_length_mm / 1000) * (p.box_width_mm / 1000)) + p.cbm_const AS case_cbm
INTO int.calc_box_dims
FROM dev.product p;

/* CREATE INDEX idx_calc_box_dims_sku
    ON int.calc_box_dims (tech_sku_id); */