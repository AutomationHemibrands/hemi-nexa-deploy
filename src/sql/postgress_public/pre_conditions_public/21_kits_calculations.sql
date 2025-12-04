DROP TABLE IF EXISTS int.kit_part_non_sellable_costs;
SELECT tech_sku_id, ddp AS cost
INTO int.kit_part_non_sellable_costs
FROM dev.product
WHERE product_or_kit = 'PRODUCT_KIT_NON_SELLABLE';

DROP TABLE IF EXISTS int.kit_part_cost_per_container;
SELECT
    pk.tech_sku_id_kit,
    pk.tech_sku_id_part,
    CASE 
      WHEN part.product_or_kit = 'PRODUCT_KIT_SELLABLE'     THEN lc40hc.landed_cost_40hc
      WHEN part.product_or_kit = 'PRODUCT_KIT_NON_SELLABLE' THEN kpc.cost
    END AS cost_40hc,
    CASE 
      WHEN part.product_or_kit = 'PRODUCT_KIT_SELLABLE'     THEN lc45hc.landed_cost_45hc
      WHEN part.product_or_kit = 'PRODUCT_KIT_NON_SELLABLE' THEN kpc.cost
    END AS cost_45hc,
    CASE 
      WHEN part.product_or_kit = 'PRODUCT_KIT_SELLABLE'     THEN lc40std.landed_cost_40std
      WHEN part.product_or_kit = 'PRODUCT_KIT_NON_SELLABLE' THEN kpc.cost
    END AS cost_40std,
    CASE 
      WHEN part.product_or_kit = 'PRODUCT_KIT_SELLABLE'     THEN lc20std.landed_cost_20std
      WHEN part.product_or_kit = 'PRODUCT_KIT_NON_SELLABLE' THEN kpc.cost
    END AS cost_20std,
    CASE 
      WHEN part.product_or_kit = 'PRODUCT_KIT_SELLABLE'     THEN lc53ft.landed_cost_53ft
      WHEN part.product_or_kit = 'PRODUCT_KIT_NON_SELLABLE' THEN kpc.cost
    END AS cost_53ft
INTO int.kit_part_cost_per_container
FROM dev.product_kits pk
INNER JOIN dev.product part
        ON part.tech_sku_id = pk.tech_sku_id_part
LEFT JOIN int.kit_part_non_sellable_costs kpc
       ON kpc.tech_sku_id = part.tech_sku_id
      AND part.product_or_kit = 'PRODUCT_KIT_NON_SELLABLE'
LEFT JOIN int.landed_cost_40hc  lc40hc  ON lc40hc.tech_sku_id  = part.tech_sku_id
LEFT JOIN int.landed_cost_45hc  lc45hc  ON lc45hc.tech_sku_id  = part.tech_sku_id
LEFT JOIN int.landed_cost_40std lc40std ON lc40std.tech_sku_id = part.tech_sku_id
LEFT JOIN int.landed_cost_20std lc20std ON lc20std.tech_sku_id = part.tech_sku_id
LEFT JOIN int.landed_cost_53ft  lc53ft  ON lc53ft.tech_sku_id  = part.tech_sku_id;

DROP TABLE IF EXISTS int.kit_landed_cost;
SELECT 
    tech_sku_id_kit,
    CASE WHEN COUNT(*) = COUNT(cost_40hc)  THEN SUM(cost_40hc)  ELSE NULL END AS kit_cost_40hc,
    CASE WHEN COUNT(*) = COUNT(cost_45hc)  THEN SUM(cost_45hc)  ELSE NULL END AS kit_cost_45hc,
    CASE WHEN COUNT(*) = COUNT(cost_40std) THEN SUM(cost_40std) ELSE NULL END AS kit_cost_40std,
    CASE WHEN COUNT(*) = COUNT(cost_20std) THEN SUM(cost_20std) ELSE NULL END AS kit_cost_20std,
    CASE WHEN COUNT(*) = COUNT(cost_53ft)  THEN SUM(cost_53ft)  ELSE NULL END AS kit_cost_53ft
INTO int.kit_landed_cost
FROM int.kit_part_cost_per_container
GROUP BY tech_sku_id_kit;


