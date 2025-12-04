DROP TABLE IF EXISTS int.product_commission;

CREATE TABLE int.product_commission AS
SELECT
 p.tech_sku_id,
 CASE UPPER(icg.incoterm)

   WHEN 'FOB' THEN 
     CASE 
       WHEN p.commission_percentage IS NULL OR p.fob IS NULL THEN NULL
       ELSE ROUND((p.commission_percentage * p.fob)::numeric, 4)
     END

   WHEN 'EXW' THEN 
     CASE 
       WHEN p.commission_percentage IS NULL OR p.exw IS NULL THEN NULL
       ELSE ROUND((p.commission_percentage * p.exw)::numeric, 4)
     END

   WHEN 'DDP' THEN 
     CASE 
       WHEN p.commission_percentage IS NULL OR p.ddp IS NULL THEN NULL
       ELSE ROUND((p.commission_percentage * p.ddp)::numeric, 4)
     END

   WHEN 'CNF' THEN 
     CASE 
       WHEN p.commission_percentage IS NULL OR p.cnf IS NULL THEN NULL
       ELSE ROUND((p.commission_percentage * p.cnf)::numeric, 4)
     END

   WHEN 'CNF_DIFF' THEN 
     CASE 
       WHEN p.commission_percentage IS NULL OR p.cnf_diff IS NULL THEN NULL
       ELSE ROUND((p.commission_percentage * p.cnf_diff)::numeric, 4)
     END

   ELSE NULL
 END AS commission_amount

FROM dev.product p
LEFT JOIN dev.incoterm_cost_group icg
  ON UPPER(p.origin_country) = UPPER(icg.country)
 AND UPPER(p.vendor)         = UPPER(icg.vendor)
 AND UPPER(icg.cost_group)   = 'COMMISSION';


/* CREATE INDEX idx_product_commission_sku
    ON int.product_commission (tech_sku_id);
 */
