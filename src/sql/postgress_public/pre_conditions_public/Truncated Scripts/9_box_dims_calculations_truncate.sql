TRUNCATE int.calc_box_dims;

INSERT INTO int.calc_box_dims (
    tech_sku_id,
    box_length_in,
    box_height_in,
    box_width_in,
    carton_weight_lb,
    case_cbm
)
SELECT
    p.tech_sku_id,
    p.box_length_mm / 25.4 AS box_length_in,
    p.box_height_mm / 25.4 AS box_height_in,
    p.box_width_mm  / 25.4 AS box_width_in,
    p.carton_weight_kg * 2.204 AS carton_weight_lb,
    ((p.box_height_mm / 1000) * (p.box_length_mm / 1000) * (p.box_width_mm / 1000)) + p.cbm_const AS case_cbm
FROM public.product p;
