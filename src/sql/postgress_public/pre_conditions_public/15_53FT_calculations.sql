    DROP TABLE IF EXISTS int.calc_53ft;
    SELECT
        p.tech_sku_id,
        bd.case_cbm,
        COALESCE(
            CASE 
                WHEN (p.polybag_per_pallet IS NOT NULL) AND (p.polybag_product_pallets_per_53ft IS NOT NULL)
                    THEN p.polybag_per_pallet * p.polybag_product_pallets_per_53ft
                ELSE p.confirmed_carton_per_53ft
            END,
            FLOOR(cap.value / NULLIF(bd.case_cbm, 0))
        ) AS calculated_cartons_53ft_per_volume,
        COALESCE(
            CASE 
                WHEN (p.polybag_per_pallet IS NOT NULL) AND (p.polybag_product_pallets_per_53ft IS NOT NULL)
                    THEN p.polybag_per_pallet * p.polybag_product_pallets_per_53ft
                ELSE p.confirmed_carton_per_53ft
            END,
            FLOOR(cap.value / NULLIF(bd.case_cbm, 0))
        ) * p.case_pack AS calculated_case_pack_53ft_per_volume,
        CASE
            WHEN FLOOR(mw.value / NULLIF(p.carton_weight_kg, 0)) <
                COALESCE(
                    CASE 
                        WHEN (p.polybag_per_pallet IS NOT NULL) AND (p.polybag_product_pallets_per_53ft IS NOT NULL)
                            THEN p.polybag_per_pallet * p.polybag_product_pallets_per_53ft
                        ELSE p.confirmed_carton_per_53ft
                    END,
                    FLOOR(cap.value / NULLIF(bd.case_cbm, 0))
                )
            THEN FLOOR(mw.value / NULLIF(p.carton_weight_kg, 0))
            ELSE COALESCE(
                    CASE 
                        WHEN (p.polybag_per_pallet IS NOT NULL) AND (p.polybag_product_pallets_per_53ft IS NOT NULL)
                            THEN p.polybag_per_pallet * p.polybag_product_pallets_per_53ft
                        ELSE p.confirmed_carton_per_53ft
                    END,
                    FLOOR(cap.value / NULLIF(bd.case_cbm, 0))
                )
        END AS optimal_cartons_per_53ft,
        CASE
            WHEN FLOOR(mw.value / NULLIF(p.carton_weight_kg, 0)) <
                COALESCE(
                    CASE 
                        WHEN (p.polybag_per_pallet IS NOT NULL) AND (p.polybag_product_pallets_per_53ft IS NOT NULL)
                            THEN p.polybag_per_pallet * p.polybag_product_pallets_per_53ft
                        ELSE p.confirmed_carton_per_53ft
                    END,
                    FLOOR(cap.value / NULLIF(bd.case_cbm, 0))
                )
            THEN FLOOR(mw.value / NULLIF(p.carton_weight_kg, 0)) * p.case_pack
            ELSE 
            CASE  WHEN (p.polybag_per_pallet IS NOT NULL) AND (p.polybag_product_pallets_per_53ft IS NOT NULL) AND (p.pieces_per_polybag IS NOT NULL)
                    THEN p.polybag_per_pallet * p.polybag_product_pallets_per_53ft * p.pieces_per_polybag
                ELSE
                    COALESCE(
                        CASE 
                            WHEN (p.polybag_per_pallet IS NOT NULL) AND (p.polybag_product_pallets_per_53ft IS NOT NULL)
                                THEN p.polybag_per_pallet * p.polybag_product_pallets_per_53ft
                            ELSE p.confirmed_carton_per_53ft
                        END,
                        FLOOR(cap.value / NULLIF(bd.case_cbm, 0))
                    ) * p.case_pack
            END
        END AS optimal_pieces_per_53ft
    INTO int.calc_53ft
    FROM dev.product p
    CROSS JOIN int.maximum_weight_in_container mw
    CROSS JOIN int.max_capacity_53ft_cbm cap
    LEFT JOIN int.calc_box_dims bd
    ON bd.tech_sku_id = p.tech_sku_id;

    /* CREATE INDEX idx_calc_53ft_sku
        ON int.calc_53ft (tech_sku_id); */
