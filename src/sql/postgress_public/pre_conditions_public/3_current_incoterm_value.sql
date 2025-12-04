DROP TABLE IF EXISTS int.vigent_product_cost_per_incoterm;
SELECT
  phc.tech_sku_id,
  phc.import_incoterm,
  phc.cost,
  phc.start_date,
  phc.end_date,
  phc.cost_update_commentary,
  ROW_NUMBER() OVER (
    PARTITION BY phc.tech_sku_id, phc.import_incoterm
    ORDER BY phc.start_date DESC, phc.end_date DESC
  ) AS rn
INTO int.vigent_product_cost_per_incoterm
FROM dev.product_historic_costs phc
WHERE phc.start_date <= CURRENT_DATE
  AND (CURRENT_DATE < phc.end_date OR phc.end_date IS NULL);

/* CREATE INDEX idx_vigent_rn_tech
    ON int.vigent_product_cost_per_incoterm (rn, tech_sku_id); */


DROP TABLE IF EXISTS int.current_product_costs;
CREATE TABLE int.current_product_costs AS
SELECT
  tech_sku_id,

  ROUND(MAX(CASE WHEN import_incoterm = 'FOB'      THEN cost END)::numeric, 3) AS fob_current_cost_value,
  MAX(CASE WHEN import_incoterm = 'FOB'      THEN start_date END)             AS fob_current_cost_start_date,
  MAX(CASE WHEN import_incoterm = 'FOB'      THEN end_date END)               AS fob_current_cost_end_date,
  MAX(CASE WHEN import_incoterm = 'FOB'      THEN cost_update_commentary END) AS fob_current_cost_update_commentary,

  ROUND(MAX(CASE WHEN import_incoterm = 'EXW' THEN cost END)::numeric, 3)     AS exw_current_cost_value,
  MAX(CASE WHEN import_incoterm = 'EXW' THEN start_date END)                  AS exw_current_cost_start_date,
  MAX(CASE WHEN import_incoterm = 'EXW' THEN end_date END)                    AS exw_current_cost_end_date,
  MAX(CASE WHEN import_incoterm = 'EXW' THEN cost_update_commentary END)      AS exw_current_cost_update_commentary,

  ROUND(MAX(CASE WHEN import_incoterm = 'DDP' THEN cost END)::numeric, 3)     AS ddp_current_cost_value,
  MAX(CASE WHEN import_incoterm = 'DDP' THEN start_date END)                  AS ddp_current_cost_start_date,
  MAX(CASE WHEN import_incoterm = 'DDP' THEN end_date END)                    AS ddp_current_cost_end_date,
  MAX(CASE WHEN import_incoterm = 'DDP' THEN cost_update_commentary END)      AS ddp_current_cost_update_commentary,

  ROUND(MAX(CASE WHEN import_incoterm = 'CNF_DIFF' THEN cost END)::numeric, 3) AS cnf_diff_current_cost_value,
  MAX(CASE WHEN import_incoterm = 'CNF_DIFF' THEN start_date END)              AS cnf_diff_current_cost_start_date,
  MAX(CASE WHEN import_incoterm = 'CNF_DIFF' THEN end_date END)                AS cnf_diff_current_cost_end_date,
  MAX(CASE WHEN import_incoterm = 'CNF_DIFF' THEN cost_update_commentary END)  AS cnf_diff_current_cost_update_commentary,

  ROUND(MAX(CASE WHEN import_incoterm = 'CNF' THEN cost END)::numeric, 3)     AS cnf_current_cost_value,
  MAX(CASE WHEN import_incoterm = 'CNF' THEN start_date END)                  AS cnf_current_cost_start_date,
  MAX(CASE WHEN import_incoterm = 'CNF' THEN end_date END)                    AS cnf_current_cost_end_date,
  MAX(CASE WHEN import_incoterm = 'CNF' THEN cost_update_commentary END)      AS cnf_current_cost_update_commentary

FROM int.vigent_product_cost_per_incoterm
WHERE rn = 1
GROUP BY tech_sku_id;

/* CREATE INDEX idx_current_costs_tech_sku_id
    ON int.current_product_costs (tech_sku_id);
 */