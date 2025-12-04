DROP TABLE IF EXISTS int.calc_duties;
SELECT 
    p.tech_sku_id,
    CASE 
        WHEN cca.origin_country IS NULL
            THEN (mpf.value / 100) + (hmf.value / 100) + (ph.hts_duty / 100)
        ELSE (mpf.value / 100) + (hmf.value / 100)
    END AS duty_percentage,
    ph.fixed_duty_per_piece,
    CASE dic.incoterm
        WHEN 'FOB' THEN 
            p.fob * (
                CASE WHEN cca.origin_country IS NULL
                     THEN (mpf.value / 100) + (hmf.value / 100) + (ph.hts_duty / 100)
                     ELSE (mpf.value / 100) + (hmf.value / 100)
                END
            ) + COALESCE(ph.fixed_duty_per_piece, 0) * p.pieces_per_unit
        WHEN 'EXW' THEN 
            p.exw * (
                CASE WHEN cca.origin_country IS NULL
                     THEN (mpf.value / 100) + (hmf.value / 100) + (ph.hts_duty / 100) 
                     ELSE (mpf.value / 100) + (hmf.value / 100)
                END
            ) + COALESCE(ph.fixed_duty_per_piece, 0) * p.pieces_per_unit
        WHEN 'DDP' THEN 
            p.ddp * (
                CASE WHEN cca.origin_country IS NULL
                     THEN (mpf.value / 100) + (hmf.value / 100) + (ph.hts_duty / 100) 
                     ELSE (mpf.value / 100) + (hmf.value / 100)
                END
            ) + COALESCE(ph.fixed_duty_per_piece, 0) * p.pieces_per_unit
        WHEN 'CNF' THEN 
            p.cnf * (
                CASE WHEN cca.origin_country IS NULL
                     THEN (mpf.value / 100) + (hmf.value / 100) + (ph.hts_duty / 100) 
                     ELSE (mpf.value / 100) + (hmf.value / 100)
                END
            ) + COALESCE(ph.fixed_duty_per_piece, 0) * p.pieces_per_unit
        WHEN 'CNF_DIFF' THEN 
            p.cnf_diff * (
                CASE WHEN cca.origin_country IS NULL
                     THEN (mpf.value / 100) + (hmf.value / 100) + (ph.hts_duty / 100) 
                     ELSE (mpf.value / 100) + (hmf.value / 100)
                END
            ) + COALESCE(ph.fixed_duty_per_piece, 0) * p.pieces_per_unit
    END AS duty_cost
INTO int.calc_duties
FROM dev.product p
CROSS JOIN int.merchandise_processing_fee mpf
CROSS JOIN int.habour_maintenance_fee hmf
LEFT JOIN int.product_hts ph
       ON ph.tech_sku_id = p.tech_sku_id
LEFT JOIN int.current_commercial_agreements cca
       ON  cca.origin_country      = UPPER(p.origin_country)
       AND cca.destination_country = 'UNITED STATES'
       AND (cca.raw_material = 'ALL' OR cca.raw_material = UPPER(p.raw_material))
LEFT JOIN dev.incoterm_cost_group dic
       ON UPPER(p.origin_country)  = UPPER(dic.country)
      AND UPPER(p.vendor)          = UPPER(dic.vendor)
      AND UPPER(dic.cost_group)    = 'DUTIES';

-- int.product_hts
/* CREATE INDEX idx_product_hts_sku
    ON int.product_hts (tech_sku_id);

-- int.current_commercial_agreements
CREATE INDEX idx_current_com_agreement
    ON int.current_commercial_agreements (origin_country, destination_country, raw_material);

-- tabla final
CREATE INDEX idx_calc_duties_sku
    ON int.calc_duties (tech_sku_id);
 */