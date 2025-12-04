DROP TABLE IF EXISTS int.habour_maintenance_fee;
SELECT value
INTO int.habour_maintenance_fee
FROM dev.other_parameters
WHERE parameter = 'habour_maintenance_fee';

DROP TABLE IF EXISTS int.merchandise_processing_fee;
SELECT value
INTO int.merchandise_processing_fee
FROM dev.other_parameters
WHERE parameter = 'merchandise_processing_fee';

DROP TABLE IF EXISTS int.maximum_weight_in_container;
SELECT value
INTO int.maximum_weight_in_container
FROM dev.other_parameters
WHERE parameter = 'maximum_weight_in_container';

DROP TABLE IF EXISTS int.max_capacity_40hc_cbm;
SELECT value
INTO int.max_capacity_40hc_cbm
FROM dev.other_parameters
WHERE parameter = 'max_capacity_40hc_cbm';

DROP TABLE IF EXISTS int.max_capacity_45hc_cbm;
SELECT value
INTO int.max_capacity_45hc_cbm
FROM dev.other_parameters
WHERE parameter = 'max_capacity_45hc_cbm';

DROP TABLE IF EXISTS int.max_capacity_40std_cbm;
SELECT value
INTO int.max_capacity_40std_cbm
FROM dev.other_parameters
WHERE parameter = 'max_capacity_40std_cbm';

DROP TABLE IF EXISTS int.max_capacity_20std_cbm;
SELECT value
INTO int.max_capacity_20std_cbm
FROM dev.other_parameters
WHERE parameter = 'max_capacity_20std_cbm';

DROP TABLE IF EXISTS int.max_capacity_53ft_cbm;
SELECT value
INTO int.max_capacity_53ft_cbm
FROM dev.other_parameters
WHERE parameter = 'max_capacity_53ft_cbm';

DROP TABLE IF EXISTS int.realese_port_cost;
SELECT value
INTO int.realese_port_cost
FROM dev.port_cost_parameters
WHERE logistic_cost = 'RELEASE'
  AND start_date <= CURRENT_DATE
  AND end_date   > CURRENT_DATE;

DROP TABLE IF EXISTS int.exams_insuarance_port_cost;
SELECT value
INTO int.exams_insuarance_port_cost
FROM dev.port_cost_parameters
WHERE logistic_cost = 'EXAMS_INSURANCE'
  AND start_date <= CURRENT_DATE
  AND end_date   > CURRENT_DATE;

DROP TABLE IF EXISTS int.pallets_port_cost;
SELECT value
INTO int.pallets_port_cost
FROM dev.port_cost_parameters
WHERE logistic_cost = 'PALLETS'
  AND start_date <= CURRENT_DATE
  AND end_date   > CURRENT_DATE;


/* Son tablas unidimensionales, no tiene sentido indexar */