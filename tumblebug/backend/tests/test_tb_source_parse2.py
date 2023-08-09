import pytest
from code_generator.code_parse import lookup, parse_generated_code

CORRECT_SOURCE_CODE = r"""
# ┌───────────────────────────────────────┐
# │                                       │
# │     This file is auto-generated.      │
# │         PLEASE DO NOT MODIFY.         │
# │                                       │
# └───────────────────────────────────────┘
# time generated: 2022-08-26T17:28:28.911403
# file id: 022e5671
#



# ====================== tumblebug config ======================

from tumblebug.feature_selection import FeatureSelectionModel, FeatureSelectionRunner
from tumblebug.feature_selection.config import (
    AlgorithmConfig,
    FeatureSelectionRunnerConfig,
    FeatureTablesConfig,
    LabelTableConfig,
    ProfilingTableConfig,
)
from tumblebug.data_profiling.schema import ProfilingTableSchema

# 1. 設定 config
feature_selection_runner_config = FeatureSelectionRunnerConfig(
    label_table_config=LabelTableConfig(
        full_table_name="default.label_table",
        target_id_column_names=['customer_id'],
        time_column_name="yyyymm",
        label_column_name="label",
        sampling_rate=0.8,
        positive_sampling_rate=0.5,
    ),
    feature_tables_config=FeatureTablesConfig(
        use_databases=['default'],
        included_tables=[],
        excluded_tables=['default.label_table, default.xxx'],
        upperbound_of_null_percentage_on_date_type=0.99,
        upperbound_of_null_percentage_on_time_type=0.98,
        upperbound_of_null_percentage_on_categorical_type=0.97,
        upperbound_of_null_percentage_on_boolean_type=0.96,
        upperbound_of_null_percentage_on_numerical_type=0.95,
        upperbound_of_distinct_percentage_on_categorical_type=0.94,
        upperbound_of_distinct_count_on_categorical_type=101,
        max_num_df_per_selection=19,
    ),
    profiling_table_config=ProfilingTableConfig(
        use_profile_table=True,
        reference_profiling_tables=[],
        profiling_table_prefix="tb_profiling",
        collect_new_profiling_info=True,
        output_profiling_db="default",
        output_profiling_table_suffix="my_profiling_test",
    ),
    algorithm_config=AlgorithmConfig(
        num_quantiles=4,
        min_label_su=0.1,
        second_filter_early_stopping=3,
        raise_if_any_table_fail_load=True,
        raise_if_any_table_fail_join=True,
    ),
)

# 2. 執行特徵篩選任務
custom_spark_conf={
    "spark.driver.cores": "123",
    "spark.spark.driver.memory": "168GB",
    "spark.executor.instances": "888",
    "spark.executor.memory": "92GB",
    "spark.executor.cores": "77",
    "spark.dynamicAllocation.enabled": True
}
runner = FeatureSelectionRunner(feature_selection_config=feature_selection_runner_config, spark_config=custom_spark_conf)

# execute
feature_selection_model = runner.fit()

# print the result (test only)
feature_selection_model.tb_complete_result.dict()

# ====================== key table config ======================
from tumblebug.feature_selection.config import KeyTableConfig
from tumblebug.feature_selection.constants import FCBFLevel

key_table_config = KeyTableConfig(
    full_table_name="default.label_table", target_id_column_names=['customer_id'], time_column_name="yyyymm"
)

# FCBFLevel.FIRST = "first"
df = feature_selection_model.transform(key_table_config, level=FCBFLevel.FIRST)

# print the result (test only)
df.show()


# ================= end of geneated code ================="""


class TestTbCodeParsing:

    def setup_method(self, method):
        pass

    def teardown_method(self, method):
        pass


    def test_parse_full_source_code_should_extract_proper_values(self):

        # Arrange
        m = parse_generated_code(CORRECT_SOURCE_CODE)

        # Assert
        assert next(lookup("spark.spark.driver.memory", m)) == "168GB"

        assert next(lookup("spark.executor.instances", m)) == "888"

        # with pytest.raises(StopIteration):
        #     v = next(lookup(["YOU_SHOULD_NOT_FIND_THIS"], m))


        # assert excluded_tables == "1"
        assert next(lookup("spark.executor.instances", m)) == "888"
        assert next(lookup("spark.executor.memory", m)) == "92GB"
        assert next(lookup("spark.executor.cores", m)) == "77"
        assert next(lookup("spark.dynamicAllocation.enabled", m)) == True
        assert next(lookup("full_table_name", m)) == "default.label_table"
        assert next(lookup("output_profiling_db", m)) == "default"

        # with pytest.raises(StopIteration):
        assert next(lookup("use_databases", m)) == "default"
        assert next(lookup("included_tables", m)) != "default.abc"
        assert next(lookup("excluded_tables", m)) == "default.label_table, default.xxx"
        assert next(lookup("upperbound_of_null_percentage_on_date_type", m)) == 0.99
        assert next(lookup("upperbound_of_null_percentage_on_time_type", m)) == 0.98
        assert next(lookup("upperbound_of_null_percentage_on_categorical_type", m)) == 0.97
        assert next(lookup("upperbound_of_null_percentage_on_boolean_type", m)) == 0.96
        assert next(lookup("upperbound_of_null_percentage_on_numerical_type", m)) == 0.95
        assert next(lookup("upperbound_of_distinct_percentage_on_categorical_type", m)) == 0.94
        assert next(lookup("upperbound_of_distinct_count_on_categorical_type", m)) == 101
        assert next(lookup("max_num_df_per_selection", m)) == 19
        assert next(lookup("target_id_column_names", m)) == "customer_id"
        assert next(lookup("label_column_name", m)) == "label"
        assert next(lookup("time_column_name", m)) == "yyyymm"
        assert next(lookup("min_label_su", m)) == 0.1
        
        # we have multiple full_table_name in 2 configs.
        gen = (lookup("full_table_name", m))
        assert next(gen) == "default.label_table" # first
        assert next(gen) == "default.label_table" # second 
        
        
        
        
