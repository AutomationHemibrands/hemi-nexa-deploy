DROP TABLE IF EXISTS int.logistic_cost_40hc;
SELECT 
  p.tech_sku_id,
  COALESCE(g.ground_logistic_cost40hc, o.ocean_logistic_cost40hc) AS logistic_cost_40hc
INTO int.logistic_cost_40hc
FROM dev.product p
LEFT JOIN int.ground_logistic_cost40hc g
  ON g.tech_sku_id = p.tech_sku_id
LEFT JOIN int.ocean_logistic_cost40hc o
  ON o.tech_sku_id = p.tech_sku_id;

DROP TABLE IF EXISTS int.logistic_cost_45hc;
SELECT 
  p.tech_sku_id,
  COALESCE(g.ground_logistic_cost45hc, o.ocean_logistic_cost45hc) AS logistic_cost_45hc
INTO int.logistic_cost_45hc
FROM dev.product p
LEFT JOIN int.ground_logistic_cost45hc g
  ON g.tech_sku_id = p.tech_sku_id
LEFT JOIN int.ocean_logistic_cost45hc o
  ON o.tech_sku_id = p.tech_sku_id;

DROP TABLE IF EXISTS int.logistic_cost_40std;
SELECT 
  p.tech_sku_id,
  COALESCE(g.ground_logistic_cost40std, o.ocean_logistic_cost40std) AS logistic_cost_40std
INTO int.logistic_cost_40std
FROM dev.product p
LEFT JOIN int.ground_logistic_cost40std g
  ON g.tech_sku_id = p.tech_sku_id
LEFT JOIN int.ocean_logistic_cost40std o
  ON o.tech_sku_id = p.tech_sku_id;

DROP TABLE IF EXISTS int.logistic_cost_20std;
SELECT 
  p.tech_sku_id,
  COALESCE(g.ground_logistic_cost20std, o.ocean_logistic_cost20std) AS logistic_cost_20std
INTO int.logistic_cost_20std
FROM dev.product p
LEFT JOIN int.ground_logistic_cost20std g
  ON g.tech_sku_id = p.tech_sku_id
LEFT JOIN int.ocean_logistic_cost20std o
  ON o.tech_sku_id = p.tech_sku_id;

DROP TABLE IF EXISTS int.logistic_cost_53ft;
SELECT 
  p.tech_sku_id,
  COALESCE(g.ground_logistic_cost53ft, o.ocean_logistic_cost53ft) AS logistic_cost_53ft
INTO int.logistic_cost_53ft
FROM dev.product p
LEFT JOIN int.ground_logistic_cost53ft g
  ON g.tech_sku_id = p.tech_sku_id
LEFT JOIN int.ocean_logistic_cost53ft o
  ON o.tech_sku_id = p.tech_sku_id;

/* CREATE INDEX idx_logistic_cost_40hc_sku
    ON int.logistic_cost_40hc (tech_sku_id);

CREATE INDEX idx_logistic_cost_45hc_sku
    ON int.logistic_cost_45hc (tech_sku_id);

CREATE INDEX idx_logistic_cost_40std_sku
    ON int.logistic_cost_40std (tech_sku_id);

CREATE INDEX idx_logistic_cost_20std_sku
    ON int.logistic_cost_20std (tech_sku_id);

CREATE INDEX idx_logistic_cost_53ft_sku
    ON int.logistic_cost_53ft (tech_sku_id); */
