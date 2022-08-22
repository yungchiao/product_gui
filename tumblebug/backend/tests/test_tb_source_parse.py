import pytest
from code_generator.code_parse import lookup, parse_generated_code

PARTIAL_SOURCE_CODE = r"""
# ┌───────────────────────────────────────┐
# │                                       │
# │     This file is auto-generated.      │
# │         Please do not modify.         │
# │                                       │
# └───────────────────────────────────────┘
# time generated: 2022-08-17T08:02:59.299944
#

import pyspark.sql.types as T
import pydeequ
from pyspark.sql import SparkSession

def get_spark():
    spark = (
        SparkSession.builder.appName("foobar")
        .master("local[2]")
        .enableHiveSupport()
        .config("hive.exec.dynamic.partition.mode", "nonstrict")
        .config("spark.sql.sources.partitionOverwriteMode", "dynamic")
        .config("spark.sql.parquet.compression.codec", "uncompressed")
        .config("spark.executor.memory", "1g")
        .config("spark.jars.packages", pydeequ.deequ_maven_coord)
        .config("spark.jars.excludes", pydeequ.f2j_maven_coord)
        .config("spark.driver.cores", "2")
        .config("spark.spark.driver.memory", "16GB")
        .config("spark.executor.memory", "2GB")
        .config("spark.executor.cores", "1")
        .config("spark.executor.instances", "3")
        .config("spark.dynamicAllocation.enabled", True)
        .getOrCreate()
    )

    return spark

spark = get_spark()
"""

CORRECT_SOURCE_CODE = r"""
# ┌───────────────────────────────────────┐
# │                                       │
# │     This file is auto-generated.      │
# │         Please do not modify.         │
# │                                       │
# └───────────────────────────────────────┘
# time generated: 2022-08-17T08:02:59.299944
#

import pyspark.sql.types as T
import pydeequ
from pyspark.sql import SparkSession

def get_spark():
    spark = (
        SparkSession.builder.appName("foobar")
        .master("local[2]")
        .enableHiveSupport()
        .config("hive.exec.dynamic.partition.mode", "nonstrict")
        .config("spark.sql.sources.partitionOverwriteMode", "dynamic")
        .config("spark.sql.parquet.compression.codec", "uncompressed")
        .config("spark.executor.memory", "1g")
        .config("spark.jars.packages", pydeequ.deequ_maven_coord)
        .config("spark.jars.excludes", pydeequ.f2j_maven_coord)
        .config("spark.driver.cores", "2")
        .config("spark.spark.driver.memory", "16GB")
        .config("spark.executor.memory", "2GB")
        .config("spark.executor.cores", "1")
        .config("spark.executor.instances", "3")
        .config("spark.dynamicAllocation.enabled", True)
        .getOrCreate()
    )

    return spark

spark = get_spark()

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
        full_table_name="default.label_table1",
        target_id_column_names=['customer_id'],
        time_column_name="yyyymm",
        label_column_name="label",
        sampling_rate=0.8,
        positive_sampling_rate=0.5,
    ),
    feature_tables_config=FeatureTablesConfig(
        use_databases=['default'],
        included_tables=['default.labelyyy'],
        excluded_tables=['default.labelxxx','default.labelxxx1'],
        upperbound_of_null_percentage_on_date_type=0.94,  # type: ignore
        upperbound_of_null_percentage_on_time_type=0.92,  # type: ignore
        upperbound_of_null_percentage_on_categorical_type=0.96,
        upperbound_of_null_percentage_on_boolean_type=0.94,
        upperbound_of_null_percentage_on_numerical_type=0.87,
        upperbound_of_distinct_percentage_on_categorical_type=0.94,
        upperbound_of_distinct_count_on_categorical_type=97,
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
        min_label_su=0.0,
        second_filter_early_stopping=3,
        raise_if_any_table_fail_load=True,
        raise_if_any_table_fail_join=True,
    ),
)

# 2. 執行特徵篩選任務
runner = FeatureSelectionRunner(feature_selection_config=feature_selection_runner_config)

# execute
feature_selection_model = runner.fit()

# print the result (test only)
feature_selection_model.tb_complete_result.dict()

# ====================== key table config ======================
from tumblebug.feature_selection.config import KeyTableConfig
from tumblebug.feature_selection.constants import FCBFLevel

key_table_config = KeyTableConfig(
    full_table_name="default.key_table", target_id_column_names=['customer_id'], time_column_name="yyyymm"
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
        assert next(lookup("spark.spark.driver.memory", m)) == "16GB"

        assert next(lookup("spark.executor.instances", m)) == "3"

        with pytest.raises(StopIteration):
            next(lookup("YOU_SHOULD_NOT_FIND_THIS", m))

        # assert excluded_tables == "1"
        assert next(lookup("spark.executor.instances", m)) == "3"
        assert next(lookup("spark.executor.memory", m)) == "2GB"
        assert next(lookup("spark.executor.cores", m)) == "1"
        assert next(lookup("spark.dynamicAllocation.enabled", m)) == True
        assert next(lookup("appName", m)) == "foobar"
        assert next(lookup("full_table_name", m)) == "default.label_table1"
        assert next(lookup("upperbound_of_null_percentage_on_date_type", m)) == 0.94

        # with pytest.raises(StopIteration):
        assert next(lookup("use_databases", m)) == "default"
        assert next(lookup("included_tables", m)) != "default.abc"
        assert next(lookup("excluded_tables", m)) == "default.labelxxx,default.labelxxx1"
        assert next(lookup("upperbound_of_null_percentage_on_date_type", m)) == 0.94
        assert next(lookup("upperbound_of_null_percentage_on_time_type", m)) == 0.92
        assert next(lookup("upperbound_of_null_percentage_on_categorical_type", m)) == 0.96
        assert next(lookup("upperbound_of_null_percentage_on_boolean_type", m)) == 0.94
        assert next(lookup("upperbound_of_null_percentage_on_numerical_type", m)) == 0.87
        assert next(lookup("upperbound_of_distinct_percentage_on_categorical_type", m)) == 0.94
        assert next(lookup("upperbound_of_distinct_count_on_categorical_type", m)) == 97
        assert next(lookup("target_id_column_names", m)) == "customer_id"
        assert next(lookup("label_column_name", m)) == "label"
        assert next(lookup("time_column_name", m)) == "yyyymm"
        
        # we have multiple full_table_name in 2 configs.
        gen = (lookup("full_table_name", m))
        assert next(gen) == "default.label_table1" # first
        assert next(gen) == "default.key_table" # second 
        
        
        
        
