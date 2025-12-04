DROP TABLE IF EXISTS int.vendor_main_port;
SELECT
  UPPER(vendor)  AS vendor,
  UPPER(country) AS country,
  MIN(port)      AS port
INTO int.vendor_main_port
FROM dev.vendor_ports
WHERE main_port = TRUE
GROUP BY UPPER(vendor), UPPER(country);

/* CREATE INDEX idx_vendor_main_port_vendor
    ON int.vendor_main_port (vendor);

CREATE INDEX idx_vendor_main_port_country
    ON int.vendor_main_port (country); */