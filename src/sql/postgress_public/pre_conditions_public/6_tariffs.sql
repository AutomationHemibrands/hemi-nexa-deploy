DROP TABLE IF EXISTS int.vigent_tariff_parameters;
SELECT
  UPPER(origin_country)      AS origin_country,
  UPPER(destination_country) AS destination_country,
  start_date,
  end_date,
  value / 100              AS value,
  duty_dependent
INTO int.vigent_tariff_parameters
FROM dev.tariff_parameters
WHERE start_date <= CURRENT_DATE
  AND CURRENT_DATE < end_date;

DROP TABLE IF EXISTS int.vigent_tariff_max_start_date;
SELECT
  origin_country,
  destination_country,
  MAX(start_date) AS max_start_date
INTO int.vigent_tariff_max_start_date
FROM int.vigent_tariff_parameters
GROUP BY origin_country, destination_country;

DROP TABLE IF EXISTS int.vigent_tariff_latest_start_date;
SELECT
  vt.origin_country,
  vt.destination_country,
  vt.start_date,
  vt.end_date,
  vt.value,
  vt.duty_dependent
INTO int.vigent_tariff_latest_start_date
FROM int.vigent_tariff_parameters vt
JOIN int.vigent_tariff_max_start_date ms
  ON vt.origin_country      = ms.origin_country
 AND vt.destination_country = ms.destination_country
 AND vt.start_date          = ms.max_start_date;

DROP TABLE IF EXISTS int.vigent_tariff_max_end_date;
SELECT
  origin_country,
  destination_country,
  MAX(end_date) AS max_end_date
INTO int.vigent_tariff_max_end_date
FROM int.vigent_tariff_latest_start_date
GROUP BY origin_country, destination_country;

DROP TABLE IF EXISTS int.current_country_tariff;
SELECT
  ls.origin_country,
  ls.destination_country,
  ls.value,
  ls.duty_dependent
INTO int.current_country_tariff
FROM int.vigent_tariff_latest_start_date ls
JOIN int.vigent_tariff_max_end_date me
  ON ls.origin_country      = me.origin_country
 AND ls.destination_country = me.destination_country
 AND ls.end_date            = me.max_end_date;

DROP TABLE IF EXISTS int.vigent_tariff_hts_exceptions;
SELECT
    hts_code,
    UPPER(origin_country) AS origin_country,
    UPPER(destination_country) AS destination_country,
    special_tariff_value / 100 AS value,
    start_date,
    end_date
INTO int.vigent_tariff_hts_exceptions
FROM dev.tariff_hts_exceptions
WHERE cost_group = 'tariff'
  AND CURRENT_DATE >= start_date::date
  AND CURRENT_DATE <  end_date::date;

DROP TABLE IF EXISTS int.product_special_tariff_candidates;
SELECT
    p.tech_sku_id,
    e.value,
    ROW_NUMBER() OVER (
        PARTITION BY p.tech_sku_id
        ORDER BY e.start_date DESC, e.end_date DESC
    ) AS row_number
INTO int.product_special_tariff_candidates
FROM dev.product p
INNER JOIN int.product_hts ph
  ON ph.tech_sku_id = p.tech_sku_id
INNER JOIN int.vigent_tariff_hts_exceptions e
  ON e.hts_code = ph.hts_code
 AND e.origin_country  = UPPER(p.origin_country)
 AND e.destination_country = 'UNITED STATES';

DROP TABLE IF EXISTS int.product_special_tariff;
SELECT tech_sku_id, value
INTO int.product_special_tariff
FROM int.product_special_tariff_candidates
WHERE row_number = 1;

DROP TABLE IF EXISTS int.product_tariff_final;
SELECT
    p.tech_sku_id,
    COALESCE(pst.value, ct.value) AS value
INTO int.product_tariff_final
FROM dev.product p
LEFT JOIN int.product_special_tariff pst
  ON pst.tech_sku_id = p.tech_sku_id
LEFT JOIN int.current_country_tariff ct
  ON ct.origin_country      = UPPER(p.origin_country)
 AND ct.destination_country = 'UNITED STATES';

/*  CREATE INDEX idx_vtp_key
    ON int.vigent_tariff_parameters (origin_country, destination_country);

CREATE INDEX idx_vtp_max_start
    ON int.vigent_tariff_max_start_date (origin_country, destination_country, max_start_date);

CREATE INDEX idx_vtp_latest_start
    ON int.vigent_tariff_latest_start_date (origin_country, destination_country);

CREATE INDEX idx_vtp_max_end
    ON int.vigent_tariff_max_end_date (origin_country, destination_country, max_end_date);

CREATE INDEX idx_current_country_tariff
    ON int.current_country_tariff (origin_country, destination_country);

CREATE INDEX idx_vtp_hts_exceptions_join
    ON int.vigent_tariff_hts_exceptions (hts_code, origin_country, destination_country);

CREATE INDEX idx_pst_candidates_rn_sku
    ON int.product_special_tariff_candidates (row_number, tech_sku_id);

CREATE INDEX idx_product_special_tariff_sku
    ON int.product_special_tariff (tech_sku_id);

CREATE INDEX idx_product_tariff_final_sku
    ON int.product_tariff_final (tech_sku_id); */
