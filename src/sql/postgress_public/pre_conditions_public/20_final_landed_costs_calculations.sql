-- landed cost 40hc

DROP TABLE IF EXISTS int.landed_cost_40hc;

CREATE TABLE int.landed_cost_40hc AS
SELECT
  p.tech_sku_id,
  CASE logistic_incoterm.incoterm

    WHEN 'FOB' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.fob, 0)::numeric
        + COALESCE(log_40hc.logistic_cost_40hc, 0)::numeric
      ), 3)

    WHEN 'EXW' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.exw, 0)::numeric
        + COALESCE(log_40hc.logistic_cost_40hc, 0)::numeric
      ), 3)

    WHEN 'DDP' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.ddp, 0)::numeric
        + COALESCE(log_40hc.logistic_cost_40hc, 0)::numeric
      ), 3)

    WHEN 'CNF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf, 0)::numeric
        + COALESCE(log_40hc.logistic_cost_40hc, 0)::numeric
      ), 3)

    WHEN 'CNF_DIFF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf_diff, 0)::numeric
        + COALESCE(log_40hc.logistic_cost_40hc, 0)::numeric
      ), 3)

  END AS landed_cost_40hc

FROM dev.product p
LEFT JOIN int.calc_duties td
  ON td.tech_sku_id = p.tech_sku_id
LEFT JOIN int.calc_tariff tarf
  ON tarf.tech_sku_id = p.tech_sku_id
LEFT JOIN int.logistic_cost_40hc log_40hc
  ON log_40hc.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group logistic_incoterm
  ON UPPER(p.origin_country) = UPPER(logistic_incoterm.country)
 AND UPPER(p.vendor)         = UPPER(logistic_incoterm.vendor)
 AND UPPER(logistic_incoterm.cost_group) = 'LOGISTIC';

DROP TABLE IF EXISTS int.landed_cost_45hc;

CREATE TABLE int.landed_cost_45hc AS
SELECT
  p.tech_sku_id,
  CASE logistic_incoterm.incoterm

    WHEN 'FOB' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.fob, 0)::numeric
        + COALESCE(log_45hc.logistic_cost_45hc, 0)::numeric
      ), 3)

    WHEN 'EXW' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.exw, 0)::numeric
        + COALESCE(log_45hc.logistic_cost_45hc, 0)::numeric
      ), 3)

    WHEN 'DDP' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.ddp, 0)::numeric
        + COALESCE(log_45hc.logistic_cost_45hc, 0)::numeric
      ), 3)

    WHEN 'CNF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf, 0)::numeric
        + COALESCE(log_45hc.logistic_cost_45hc, 0)::numeric
      ), 3)

    WHEN 'CNF_DIFF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf_diff, 0)::numeric
        + COALESCE(log_45hc.logistic_cost_45hc, 0)::numeric
      ), 3)

  END AS landed_cost_45hc

FROM dev.product p
LEFT JOIN int.calc_duties td
  ON td.tech_sku_id = p.tech_sku_id
LEFT JOIN int.calc_tariff tarf
  ON tarf.tech_sku_id = p.tech_sku_id
LEFT JOIN int.logistic_cost_45hc log_45hc
  ON log_45hc.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group logistic_incoterm
  ON UPPER(p.origin_country) = UPPER(logistic_incoterm.country)
 AND UPPER(p.vendor)         = UPPER(logistic_incoterm.vendor)
 AND UPPER(logistic_incoterm.cost_group) = 'LOGISTIC';



DROP TABLE IF EXISTS int.landed_cost_40std;

CREATE TABLE int.landed_cost_40std AS
SELECT
  p.tech_sku_id,
  CASE logistic_incoterm.incoterm

    WHEN 'FOB' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.fob, 0)::numeric
        + COALESCE(log_40std.logistic_cost_40std, 0)::numeric
      ), 3)

    WHEN 'EXW' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.exw, 0)::numeric
        + COALESCE(log_40std.logistic_cost_40std, 0)::numeric
      ), 3)

    WHEN 'DDP' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.ddp, 0)::numeric
        + COALESCE(log_40std.logistic_cost_40std, 0)::numeric
      ), 3)

    WHEN 'CNF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf, 0)::numeric
        + COALESCE(log_40std.logistic_cost_40std, 0)::numeric
      ), 3)

    WHEN 'CNF_DIFF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf_diff, 0)::numeric
        + COALESCE(log_40std.logistic_cost_40std, 0)::numeric
      ), 3)

  END AS landed_cost_40std

FROM dev.product p
LEFT JOIN int.calc_duties td
  ON td.tech_sku_id = p.tech_sku_id
LEFT JOIN int.calc_tariff tarf
  ON tarf.tech_sku_id = p.tech_sku_id
LEFT JOIN int.logistic_cost_40std log_40std
  ON log_40std.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group logistic_incoterm
  ON UPPER(p.origin_country) = UPPER(logistic_incoterm.country)
 AND UPPER(p.vendor)         = UPPER(logistic_incoterm.vendor)
 AND UPPER(logistic_incoterm.cost_group) = 'LOGISTIC';



DROP TABLE IF EXISTS int.landed_cost_20std;

CREATE TABLE int.landed_cost_20std AS
SELECT
  p.tech_sku_id,
  CASE logistic_incoterm.incoterm

    WHEN 'FOB' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.fob, 0)::numeric
        + COALESCE(log_20std.logistic_cost_20std, 0)::numeric
      ), 3)

    WHEN 'EXW' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.exw, 0)::numeric
        + COALESCE(log_20std.logistic_cost_20std, 0)::numeric
      ), 3)

    WHEN 'DDP' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.ddp, 0)::numeric
        + COALESCE(log_20std.logistic_cost_20std, 0)::numeric
      ), 3)

    WHEN 'CNF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf, 0)::numeric
        + COALESCE(log_20std.logistic_cost_20std, 0)::numeric
      ), 3)

    WHEN 'CNF_DIFF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf_diff, 0)::numeric
        + COALESCE(log_20std.logistic_cost_20std, 0)::numeric
      ), 3)

  END AS landed_cost_20std

FROM dev.product p
LEFT JOIN int.calc_duties td
  ON td.tech_sku_id = p.tech_sku_id
LEFT JOIN int.calc_tariff tarf
  ON tarf.tech_sku_id = p.tech_sku_id
LEFT JOIN int.logistic_cost_20std log_20std
  ON log_20std.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group logistic_incoterm
  ON UPPER(p.origin_country) = UPPER(logistic_incoterm.country)
 AND UPPER(p.vendor)         = UPPER(logistic_incoterm.vendor)
 AND UPPER(logistic_incoterm.cost_group) = 'LOGISTIC';


DROP TABLE IF EXISTS int.landed_cost_53ft;

CREATE TABLE int.landed_cost_53ft AS
SELECT
  p.tech_sku_id,
  CASE logistic_incoterm.incoterm

    WHEN 'FOB' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.fob, 0)::numeric
        + COALESCE(log_53ft.logistic_cost_53ft, 0)::numeric
      ), 3)

    WHEN 'EXW' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.exw, 0)::numeric
        + COALESCE(log_53ft.logistic_cost_53ft, 0)::numeric
      ), 3)

    WHEN 'DDP' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.ddp, 0)::numeric
        + COALESCE(log_53ft.logistic_cost_53ft, 0)::numeric
      ), 3)

    WHEN 'CNF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf, 0)::numeric
        + COALESCE(log_53ft.logistic_cost_53ft, 0)::numeric
      ), 3)

    WHEN 'CNF_DIFF' THEN
      ROUND((
          COALESCE(td.duty_cost, 0)::numeric
        + COALESCE(tarf.tariff, 0)::numeric
        + COALESCE(p.cnf_diff, 0)::numeric
        + COALESCE(log_53ft.logistic_cost_53ft, 0)::numeric
      ), 3)

  END AS landed_cost_53ft

FROM dev.product p
LEFT JOIN int.calc_duties td
  ON td.tech_sku_id = p.tech_sku_id
LEFT JOIN int.calc_tariff tarf
  ON tarf.tech_sku_id = p.tech_sku_id
LEFT JOIN int.logistic_cost_53ft log_53ft
  ON log_53ft.tech_sku_id = p.tech_sku_id
LEFT JOIN dev.incoterm_cost_group logistic_incoterm
  ON UPPER(p.origin_country) = UPPER(logistic_incoterm.country)
 AND UPPER(p.vendor)         = UPPER(logistic_incoterm.vendor)
 AND UPPER(logistic_incoterm.cost_group) = 'LOGISTIC';


/* CREATE INDEX idx_landed_cost_40hc_sku
    ON int.landed_cost_40hc (tech_sku_id);

CREATE INDEX idx_landed_cost_45hc_sku
    ON int.landed_cost_45hc (tech_sku_id);

CREATE INDEX idx_landed_cost_40std_sku
    ON int.landed_cost_40std (tech_sku_id);

CREATE INDEX idx_landed_cost_20std_sku
    ON int.landed_cost_20std (tech_sku_id);

CREATE INDEX idx_landed_cost_53ft_sku
    ON int.landed_cost_53ft (tech_sku_id); */
