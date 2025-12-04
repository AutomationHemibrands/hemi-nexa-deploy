DROP TABLE IF EXISTS int.ocean_logistic_cost40hc;

CREATE TABLE int.ocean_logistic_cost40hc AS
SELECT
    p.tech_sku_id,
    CASE lic.incoterm
        WHEN 'FOB' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value)
                  / NULLIF(c40.optimal_pieces_per_40hc, 0))::numeric, 3)

        WHEN 'EXW' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value + oi.value)
                  / NULLIF(c40.optimal_pieces_per_40hc, 0))::numeric, 3)

        WHEN 'DDP' THEN
            ROUND(((rpc.value + eic.value + ppc.value)
                  / NULLIF(c40.optimal_pieces_per_40hc, 0))::numeric, 3)

        WHEN 'CNF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value)
                  / NULLIF(c40.optimal_pieces_per_40hc, 0))::numeric, 3)

        WHEN 'CNF_DIFF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value + oi.value)
                  / NULLIF(c40.optimal_pieces_per_40hc, 0))::numeric, 3)
    END AS ocean_logistic_cost40hc
FROM dev.product p
CROSS JOIN int.realese_port_cost          rpc
CROSS JOIN int.exams_insuarance_port_cost eic
CROSS JOIN int.pallets_port_cost          ppc
LEFT JOIN int.calc_40hc  c40  
    ON c40.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group lic  
    ON UPPER(p.origin_country) = UPPER(lic.country)
    AND UPPER(p.vendor)        = UPPER(lic.vendor)
    AND UPPER(lic.cost_group)  = 'LOGISTIC'
LEFT JOIN int.vendor_main_port op  
    ON op.country = UPPER(p.origin_country)
    AND op.vendor  = UPPER(p.vendor)
LEFT JOIN int.vendor_main_port dp  
    ON dp.country = 'UNITED STATES'
    AND dp.vendor  = 'HEMISPHERE'
LEFT JOIN dev.ocean_freights_parameters ofp
    ON ofp.origin_country       = p.origin_country
    AND ofp.destination_country = 'UNITED STATES'
    AND ofp.origin_port         = op.port
    AND ofp.destination_port    = dp.port
    AND ofp.container_type      = '40HC'
    AND ofp.start_date <= CURRENT_DATE
    AND ofp.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters oi  
    ON oi.country     = p.origin_country
    AND oi.inland_type = 'ORIGIN'
    AND oi.port        = op.port
    AND oi.start_date <= CURRENT_DATE
    AND oi.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters di  
    ON di.country     = 'UNITED STATES'
    AND di.inland_type = 'DESTINATION'
    AND di.port        = dp.port
    AND di.start_date <= CURRENT_DATE
    AND di.end_date   > CURRENT_DATE;


-- ocean_logistic_cost45hc

DROP TABLE IF EXISTS int.ocean_logistic_cost45hc;

CREATE TABLE int.ocean_logistic_cost45hc AS
SELECT
    p.tech_sku_id,
    CASE lic.incoterm
        WHEN 'FOB' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value)
                  / NULLIF(c45.optimal_pieces_per_45hc, 0))::numeric, 3)

        WHEN 'EXW' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value + oi.value)
                  / NULLIF(c45.optimal_pieces_per_45hc, 0))::numeric, 3)

        WHEN 'DDP' THEN
            ROUND(((rpc.value + eic.value + ppc.value)
                  / NULLIF(c45.optimal_pieces_per_45hc, 0))::numeric, 3)

        WHEN 'CNF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value)
                  / NULLIF(c45.optimal_pieces_per_45hc, 0))::numeric, 3)

        WHEN 'CNF_DIFF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value + oi.value)
                  / NULLIF(c45.optimal_pieces_per_45hc, 0))::numeric, 3)
    END AS ocean_logistic_cost45hc
FROM dev.product p
CROSS JOIN int.realese_port_cost          rpc
CROSS JOIN int.exams_insuarance_port_cost eic
CROSS JOIN int.pallets_port_cost          ppc
LEFT JOIN int.calc_45hc c45  
    ON c45.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group lic  
    ON UPPER(p.origin_country) = UPPER(lic.country)
    AND UPPER(p.vendor)        = UPPER(lic.vendor)
    AND UPPER(lic.cost_group)  = 'LOGISTIC'
LEFT JOIN int.vendor_main_port op  
    ON op.country = UPPER(p.origin_country)
    AND op.vendor  = UPPER(p.vendor)
LEFT JOIN int.vendor_main_port dp  
    ON dp.country = 'UNITED STATES'
    AND dp.vendor  = 'HEMISPHERE'
LEFT JOIN dev.ocean_freights_parameters ofp
    ON ofp.origin_country       = p.origin_country
    AND ofp.destination_country = 'UNITED STATES'
    AND ofp.origin_port         = op.port
    AND ofp.destination_port    = dp.port
    AND ofp.container_type      = '45HC'
    AND ofp.start_date <= CURRENT_DATE
    AND ofp.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters oi  
    ON oi.country     = p.origin_country
    AND oi.inland_type = 'ORIGIN'
    AND oi.port        = op.port
    AND oi.start_date <= CURRENT_DATE
    AND oi.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters di  
    ON di.country     = 'UNITED STATES'
    AND di.inland_type = 'DESTINATION'
    AND di.port        = dp.port
    AND di.start_date <= CURRENT_DATE
    AND di.end_date   > CURRENT_DATE;

-- ocean_logistic_cost40std

DROP TABLE IF EXISTS int.ocean_logistic_cost40std;

CREATE TABLE int.ocean_logistic_cost40std AS
SELECT
    p.tech_sku_id,
    CASE lic.incoterm
        WHEN 'FOB' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value)
                  / NULLIF(c40std.optimal_pieces_per_40std, 0))::numeric, 3)

        WHEN 'EXW' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value + oi.value)
                  / NULLIF(c40std.optimal_pieces_per_40std, 0))::numeric, 3)

        WHEN 'DDP' THEN
            ROUND(((rpc.value + eic.value + ppc.value)
                  / NULLIF(c40std.optimal_pieces_per_40std, 0))::numeric, 3)

        WHEN 'CNF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value)
                  / NULLIF(c40std.optimal_pieces_per_40std, 0))::numeric, 3)

        WHEN 'CNF_DIFF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value + oi.value)
                  / NULLIF(c40std.optimal_pieces_per_40std, 0))::numeric, 3)
    END AS ocean_logistic_cost40std
FROM dev.product p
CROSS JOIN int.realese_port_cost rpc
CROSS JOIN int.exams_insuarance_port_cost eic
CROSS JOIN int.pallets_port_cost ppc
LEFT JOIN int.calc_40std c40std
  ON c40std.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group lic
  ON UPPER(p.origin_country) = UPPER(lic.country)
 AND UPPER(p.vendor)         = UPPER(lic.vendor)
 AND UPPER(lic.cost_group)   = 'LOGISTIC'
LEFT JOIN int.vendor_main_port op
  ON op.country = UPPER(p.origin_country)
 AND op.vendor  = UPPER(p.vendor)
LEFT JOIN int.vendor_main_port dp
  ON dp.country = 'UNITED STATES'
 AND dp.vendor  = 'HEMISPHERE'
LEFT JOIN dev.ocean_freights_parameters ofp
  ON ofp.origin_country       = p.origin_country
 AND ofp.destination_country  = 'UNITED STATES'
 AND ofp.origin_port          = op.port
 AND ofp.destination_port     = dp.port
 AND ofp.container_type       = '40STD'
 AND ofp.start_date <= CURRENT_DATE
 AND ofp.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters oi
  ON oi.country = p.origin_country
 AND oi.inland_type = 'ORIGIN'
 AND oi.port = op.port
 AND oi.start_date <= CURRENT_DATE
 AND oi.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters di
  ON di.country = 'UNITED STATES'
 AND di.inland_type = 'DESTINATION'
 AND di.port = dp.port
 AND di.start_date <= CURRENT_DATE
 AND di.end_date   > CURRENT_DATE;


-- ocean_logistic_cost20std

DROP TABLE IF EXISTS int.ocean_logistic_cost20std;

CREATE TABLE int.ocean_logistic_cost20std AS
SELECT
    p.tech_sku_id,
    CASE lic.incoterm
        WHEN 'FOB' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value)
                  / NULLIF(c20std.optimal_pieces_per_20std, 0))::numeric, 3)

        WHEN 'EXW' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value + oi.value)
                  / NULLIF(c20std.optimal_pieces_per_20std, 0))::numeric, 3)

        WHEN 'DDP' THEN
            ROUND(((rpc.value + eic.value + ppc.value)
                  / NULLIF(c20std.optimal_pieces_per_20std, 0))::numeric, 3)

        WHEN 'CNF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value)
                  / NULLIF(c20std.optimal_pieces_per_20std, 0))::numeric, 3)

        WHEN 'CNF_DIFF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value + oi.value)
                  / NULLIF(c20std.optimal_pieces_per_20std, 0))::numeric, 3)
    END AS ocean_logistic_cost20std
FROM dev.product p
CROSS JOIN int.realese_port_cost rpc
CROSS JOIN int.exams_insuarance_port_cost eic
CROSS JOIN int.pallets_port_cost ppc
LEFT JOIN int.calc_20std c20std
  ON c20std.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group lic
  ON UPPER(p.origin_country) = UPPER(lic.country)
 AND UPPER(p.vendor)         = UPPER(lic.vendor)
 AND UPPER(lic.cost_group)   = 'LOGISTIC'
LEFT JOIN int.vendor_main_port op
  ON op.country = UPPER(p.origin_country)
 AND op.vendor  = UPPER(p.vendor)
LEFT JOIN int.vendor_main_port dp
  ON dp.country = 'UNITED STATES'
 AND dp.vendor  = 'HEMISPHERE'
LEFT JOIN dev.ocean_freights_parameters ofp
  ON ofp.origin_country      = p.origin_country
 AND ofp.destination_country = 'UNITED STATES'
 AND ofp.origin_port         = op.port
 AND ofp.destination_port    = dp.port
 AND ofp.container_type      = '20STD'
 AND ofp.start_date <= CURRENT_DATE
 AND ofp.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters oi
  ON oi.country = p.origin_country
 AND oi.inland_type = 'ORIGIN'
 AND oi.port = op.port
 AND oi.start_date <= CURRENT_DATE
 AND oi.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters di
  ON di.country = 'UNITED STATES'
 AND di.inland_type = 'DESTINATION'
 AND di.port = dp.port
 AND di.start_date <= CURRENT_DATE
 AND di.end_date   > CURRENT_DATE;


-- ocean_logistic_cost53ft

DROP TABLE IF EXISTS int.ocean_logistic_cost53ft;

CREATE TABLE int.ocean_logistic_cost53ft AS
SELECT
    p.tech_sku_id,
    CASE lic.incoterm
        WHEN 'FOB' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value)
                  / NULLIF(c53ft.optimal_pieces_per_53ft, 0))::numeric, 3)

        WHEN 'EXW' THEN
            ROUND(((rpc.value + eic.value + ppc.value + ofp.value + di.value + oi.value)
                  / NULLIF(c53ft.optimal_pieces_per_53ft, 0))::numeric, 3)

        WHEN 'DDP' THEN
            ROUND(((rpc.value + eic.value + ppc.value)
                  / NULLIF(c53ft.optimal_pieces_per_53ft, 0))::numeric, 3)

        WHEN 'CNF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value)
                  / NULLIF(c53ft.optimal_pieces_per_53ft, 0))::numeric, 3)

        WHEN 'CNF_DIFF' THEN
            ROUND(((rpc.value + eic.value + ppc.value + di.value + oi.value)
                  / NULLIF(c53ft.optimal_pieces_per_53ft, 0))::numeric, 3)
    END AS ocean_logistic_cost53ft
FROM dev.product p
CROSS JOIN int.realese_port_cost rpc
CROSS JOIN int.exams_insuarance_port_cost eic
CROSS JOIN int.pallets_port_cost ppc
LEFT JOIN int.calc_53ft c53ft
  ON c53ft.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group lic
  ON UPPER(p.origin_country) = UPPER(lic.country)
 AND UPPER(p.vendor)         = UPPER(lic.vendor)
 AND UPPER(lic.cost_group)   = 'LOGISTIC'
LEFT JOIN int.vendor_main_port op
  ON op.country = UPPER(p.origin_country)
 AND op.vendor  = UPPER(p.vendor)
LEFT JOIN int.vendor_main_port dp
  ON dp.country = 'UNITED STATES'
 AND dp.vendor  = 'HEMISPHERE'
LEFT JOIN dev.ocean_freights_parameters ofp
  ON ofp.origin_country       = p.origin_country
 AND ofp.destination_country  = 'UNITED STATES'
 AND ofp.origin_port          = op.port
 AND ofp.destination_port     = dp.port
 AND ofp.container_type       = '53FT'
 AND ofp.start_date <= CURRENT_DATE
 AND ofp.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters oi
  ON oi.country = p.origin_country
 AND oi.inland_type = 'ORIGIN'
 AND oi.port = op.port
 AND oi.start_date <= CURRENT_DATE
 AND oi.end_date   > CURRENT_DATE
LEFT JOIN dev.inland_parameters di
  ON di.country = 'UNITED STATES'
 AND di.inland_type = 'DESTINATION'
 AND di.port = dp.port
 AND di.start_date <= CURRENT_DATE
 AND di.end_date   > CURRENT_DATE;

 
CREATE INDEX idx_ocean_log_cost40hc_sku
    ON int.ocean_logistic_cost40hc (tech_sku_id);

CREATE INDEX idx_ocean_log_cost45hc_sku
    ON int.ocean_logistic_cost45hc (tech_sku_id);

CREATE INDEX idx_ocean_log_cost40std_sku
    ON int.ocean_logistic_cost40std (tech_sku_id);

CREATE INDEX idx_ocean_log_cost20std_sku
    ON int.ocean_logistic_cost20std (tech_sku_id);

CREATE INDEX idx_ocean_log_cost53ft_sku
    ON int.ocean_logistic_cost53ft (tech_sku_id);
