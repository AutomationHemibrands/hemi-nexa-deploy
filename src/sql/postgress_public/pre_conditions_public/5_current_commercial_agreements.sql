DROP TABLE IF EXISTS int.vigent_commercial_agreemments;
SELECT
  UPPER(origin_country)      AS origin_country,
  UPPER(destination_country) AS destination_country,
  UPPER(raw_material)        AS raw_material,
  start_date,
  end_date
INTO int.vigent_commercial_agreemments
FROM dev.duties_commercial_agreements dca
WHERE start_date <= CURRENT_DATE
  AND CURRENT_DATE < end_date;

DROP TABLE IF EXISTS int.country_pair_has_all;
SELECT
  origin_country,
  destination_country
INTO int.country_pair_has_all
FROM int.vigent_commercial_agreemments
WHERE raw_material = 'ALL'
GROUP BY origin_country, destination_country;

DROP TABLE IF EXISTS int.all_agreements_max_start_date;
SELECT
  v.origin_country,
  v.destination_country,
  MAX(v.start_date) AS max_start_date
INTO int.all_agreements_max_start_date
FROM int.vigent_commercial_agreemments v
INNER JOIN int.country_pair_has_all a
  ON v.origin_country = a.origin_country
 AND v.destination_country = a.destination_country
WHERE v.raw_material = 'ALL'
GROUP BY v.origin_country, v.destination_country;

DROP TABLE IF EXISTS int.all_agreements_latest_start_date;
SELECT
  v.origin_country,
  v.destination_country,
  v.raw_material,
  v.start_date,
  v.end_date
INTO int.all_agreements_latest_start_date
FROM int.vigent_commercial_agreemments v
INNER JOIN int.all_agreements_max_start_date ms
  ON ms.origin_country      = v.origin_country
 AND ms.destination_country = v.destination_country
 AND ms.max_start_date      = v.start_date
WHERE v.raw_material = 'ALL';

DROP TABLE IF EXISTS int.all_agreements_max_end_date;
SELECT
  origin_country,
  destination_country,
  MAX(end_date) AS max_end_date
INTO int.all_agreements_max_end_date
FROM int.all_agreements_latest_start_date
GROUP BY origin_country, destination_country;

DROP TABLE IF EXISTS int.current_all_agreements;
SELECT
  a.origin_country,
  a.destination_country,
  'ALL' AS raw_material
INTO int.current_all_agreements
FROM int.all_agreements_latest_start_date a
INNER JOIN int.all_agreements_max_end_date me
  ON me.origin_country      = a.origin_country
 AND me.destination_country = a.destination_country
 AND me.max_end_date        = a.end_date
GROUP BY a.origin_country, a.destination_country;

DROP TABLE IF EXISTS int.country_pair_has_material;
SELECT
  v.origin_country,
  v.destination_country,
  v.raw_material,
  v.start_date,
  v.end_date
INTO int.country_pair_has_material
FROM int.vigent_commercial_agreemments v
LEFT JOIN int.country_pair_has_all a
  ON v.origin_country      = a.origin_country
 AND v.destination_country = a.destination_country
WHERE a.origin_country IS NULL;

DROP TABLE IF EXISTS int.material_agreements_max_start_date;
SELECT
  origin_country,
  destination_country,
  raw_material,
  MAX(start_date) AS max_start_date
INTO int.material_agreements_max_start_date
FROM int.country_pair_has_material
GROUP BY origin_country, destination_country, raw_material;

DROP TABLE IF EXISTS int.material_agreements_latest_start_date;
SELECT
  m.origin_country,
  m.destination_country,
  m.raw_material,
  m.start_date,
  m.end_date
INTO int.material_agreements_latest_start_date
FROM int.country_pair_has_material m
INNER JOIN int.material_agreements_max_start_date ms
  ON ms.origin_country      = m.origin_country
 AND ms.destination_country = m.destination_country
 AND ms.raw_material        = m.raw_material
 AND ms.max_start_date      = m.start_date;

DROP TABLE IF EXISTS int.material_agreements_max_end_date;
SELECT
  origin_country,
  destination_country,
  raw_material,
  MAX(end_date) AS max_end_date
INTO int.material_agreements_max_end_date
FROM int.material_agreements_latest_start_date
GROUP BY origin_country, destination_country, raw_material;

DROP TABLE IF EXISTS int.current_material_agreements;
SELECT
  m.origin_country,
  m.destination_country,
  m.raw_material
INTO int.current_material_agreements
FROM int.material_agreements_latest_start_date m
INNER JOIN int.material_agreements_max_end_date me
  ON m.origin_country      = me.origin_country
 AND m.destination_country = me.destination_country
 AND m.raw_material        = me.raw_material
 AND m.end_date            = me.max_end_date
GROUP BY m.origin_country, m.destination_country, m.raw_material;

DROP TABLE IF EXISTS int.current_commercial_agreements;
SELECT
  origin_country,
  destination_country,
  raw_material
INTO int.current_commercial_agreements
FROM int.current_all_agreements
UNION ALL
SELECT
  origin_country,
  destination_country,
  raw_material
FROM int.current_material_agreements;

/* CREATE INDEX idx_vigent_com_agree_key
    ON int.vigent_commercial_agreemments (origin_country, destination_country, raw_material);

CREATE INDEX idx_country_pair_all
    ON int.country_pair_has_all (origin_country, destination_country);

CREATE INDEX idx_all_agree_max_start
    ON int.all_agreements_max_start_date (origin_country, destination_country, max_start_date);

CREATE INDEX idx_all_agree_latest_start
    ON int.all_agreements_latest_start_date (origin_country, destination_country);

CREATE INDEX idx_all_agree_max_end
    ON int.all_agreements_max_end_date (origin_country, destination_country, max_end_date);

CREATE INDEX idx_current_all_agree
    ON int.current_all_agreements (origin_country, destination_country);

CREATE INDEX idx_country_pair_material
    ON int.country_pair_has_material (origin_country, destination_country, raw_material);

CREATE INDEX idx_mat_agree_max_start
    ON int.material_agreements_max_start_date (origin_country, destination_country, raw_material, max_start_date);

CREATE INDEX idx_mat_agree_latest_start
    ON int.material_agreements_latest_start_date (origin_country, destination_country, raw_material);

CREATE INDEX idx_mat_agree_max_end
    ON int.material_agreements_max_end_date (origin_country, destination_country, raw_material, max_end_date);

CREATE INDEX idx_current_material_agree
    ON int.current_material_agreements (origin_country, destination_country, raw_material);

CREATE INDEX idx_current_com_agree
    ON int.current_commercial_agreements (origin_country, destination_country, raw_material); */
