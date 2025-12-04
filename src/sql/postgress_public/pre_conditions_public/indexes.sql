CREATE INDEX idx_vendor_main_port_vendor
    ON int.vendor_main_port (vendor);

CREATE INDEX idx_vendor_main_port_country
    ON int.vendor_main_port (country);

CREATE INDEX idx_vigent_rn_tech
    ON int.vigent_product_cost_per_incoterm (rn, tech_sku_id);

CREATE INDEX idx_current_costs_tech_sku_id
    ON int.current_product_costs (tech_sku_id);

-- hts_fixed
CREATE INDEX idx_hts_fixed_cat_sub
    ON int.hts_fixed (hts_category, hts_product_subtype);

-- hts_cost
CREATE INDEX idx_hts_cost_cat_sub_range
    ON int.hts_cost (hts_category, hts_product_subtype, min_value, max_value);

-- hts_volume
CREATE INDEX idx_hts_volume_cat_sub_range
    ON int.hts_volume (hts_category, hts_product_subtype, min_value, max_value);

-- product_hts_candidates
CREATE INDEX idx_hts_candidates_rn_sku
    ON int.product_hts_candidates (row_number, tech_sku_id);

-- product_hts
CREATE INDEX idx_product_hts_sku
    ON int.product_hts (tech_sku_id);

CREATE INDEX idx_vigent_com_agree_key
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
    ON int.current_commercial_agreements (origin_country, destination_country, raw_material);


 CREATE INDEX idx_vtp_key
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
    ON int.product_tariff_final (tech_sku_id);

-- int.product_hts
CREATE INDEX idx_product_hts_sku
    ON int.product_hts (tech_sku_id);

-- int.current_commercial_agreements
CREATE INDEX idx_current_com_agreement
    ON int.current_commercial_agreements (origin_country, destination_country, raw_material);

-- tabla final
CREATE INDEX idx_calc_duties_sku
    ON int.calc_duties (tech_sku_id);

CREATE INDEX idx_product_tariff_final_sku
    ON int.product_tariff_final (tech_sku_id);

CREATE INDEX idx_calc_tariff_sku
    ON int.calc_tariff (tech_sku_id);

CREATE INDEX idx_calc_box_dims_sku
    ON int.calc_box_dims (tech_sku_id);

CREATE INDEX idx_common_cpap_mold_casepack
    ON int.common_cpap (mold_key, case_pack);

CREATE INDEX idx_calc_estimated_cpap_sku
    ON int.calc_estimated_cpap (tech_sku_id);

CREATE INDEX idx_estimated_opt_cpap_dims_rest_sku
    ON int.estimated_optimal_cpap_dims_restriction (tech_sku_id);

CREATE INDEX idx_estimated_optimal_cpap_sku
    ON int.estimated_optimal_cpap (tech_sku_id);

-- Opcional según uso
CREATE INDEX idx_estimated_optimal_cpap_hemicode
    ON int.estimated_optimal_cpap (hemicode);

CREATE INDEX idx_calc_40hc_sku
    ON int.calc_40hc (tech_sku_id);

CREATE INDEX idx_calc_45hc_sku
    ON int.calc_45hc (tech_sku_id);

CREATE INDEX idx_calc_40std_sku
    ON int.calc_40std (tech_sku_id);

CREATE INDEX idx_calc_20std_sku
    ON int.calc_20std (tech_sku_id);

CREATE INDEX idx_calc_53ft_sku
    ON int.calc_53ft (tech_sku_id);

CREATE INDEX idx_vigent_ground_freights_params_key
    ON int.vigent_ground_freights_parameters (
        vendor,
        factory_name,
        origin_country,
        container_type,
        destination_country,
        destination_warehouse
    );

CREATE INDEX idx_ground_log_cost40hc_sku
    ON int.ground_logistic_cost40hc (tech_sku_id);

CREATE INDEX idx_ground_log_cost45hc_sku
    ON int.ground_logistic_cost45hc (tech_sku_id);

CREATE INDEX idx_ground_log_cost40std_sku
    ON int.ground_logistic_cost40std (tech_sku_id);

CREATE INDEX idx_ground_log_cost20std_sku
    ON int.ground_logistic_cost20std (tech_sku_id);

CREATE INDEX idx_ground_log_cost53ft_sku
    ON int.ground_logistic_cost53ft (tech_sku_id);

CREATE INDEX idx_ocean_log_cost40hc_sku
    ON int.ocean_logistic_cost40hc (tech_sku_id);

CREATE INDEX idx_ocean_log_cost45hc_sku
    ON int.ocean_logistic_cost45hc (tech_sku_id);

CREATE INDEX idx_ocean_log_cost40std_sku
    ON int.ocean_logistic_cost40std (tech_sku_id);

CREATE INDEX idx_ocean_log_cost20std_sku
    ON int.ocean_logistic_cost20std (tech_sku_id);

CREATE INDEX idx_ocean_log_cost53ft_sku
    ON int.ocean_logistic_cost53ft (tech_sku_id);

CREATE INDEX idx_logistic_cost_40hc_sku
    ON int.logistic_cost_40hc (tech_sku_id);

CREATE INDEX idx_logistic_cost_45hc_sku
    ON int.logistic_cost_45hc (tech_sku_id);

CREATE INDEX idx_logistic_cost_40std_sku
    ON int.logistic_cost_40std (tech_sku_id);

CREATE INDEX idx_logistic_cost_20std_sku
    ON int.logistic_cost_20std (tech_sku_id);

CREATE INDEX idx_logistic_cost_53ft_sku
    ON int.logistic_cost_53ft (tech_sku_id);

CREATE INDEX idx_landed_cost_40hc_sku
    ON int.landed_cost_40hc (tech_sku_id);

CREATE INDEX idx_landed_cost_45hc_sku
    ON int.landed_cost_45hc (tech_sku_id);

CREATE INDEX idx_landed_cost_40std_sku
    ON int.landed_cost_40std (tech_sku_id);

CREATE INDEX idx_landed_cost_20std_sku
    ON int.landed_cost_20std (tech_sku_id);

CREATE INDEX idx_landed_cost_53ft_sku
    ON int.landed_cost_53ft (tech_sku_id);

CREATE INDEX idx_kit_part_non_sellable_costs_sku
    ON int.kit_part_non_sellable_costs (tech_sku_id);

CREATE INDEX idx_kit_part_cost_per_container_kit
    ON int.kit_part_cost_per_container (tech_sku_id_kit);

CREATE INDEX idx_kit_landed_cost_kit
    ON int.kit_landed_cost (tech_sku_id_kit);

CREATE INDEX idx_product_commission_sku
    ON int.product_commission (tech_sku_id);


