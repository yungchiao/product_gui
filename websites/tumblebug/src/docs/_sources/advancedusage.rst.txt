====================
**進階使用方法**
====================

Tumblebug 除了基本使用方法，還有進階的設定可以加快特徵搜尋的速度，或是提高特徵搜尋的品質。
如果還沒安裝，可以按照文件 :doc:`installation` 先安裝 Tumblebug 到你的機器喔！


config 設定
=====================================

提供進階 config 設定提升 Tumblebug 效能與品質，進階使用者可以選用以下其中一種來達成不同需求。
更多參數設定請參考 :doc:`config_setting`

.. code-block:: python

    from tumblebug.feature_selection.config import (
        AlgorithmConfig,
        FeatureSelectionRunnerConfig,
        FeatureTablesConfig,
        LabelTableConfig,
        ProfilingTableConfig,
    )


1. 加快訓練速度的 config 設定
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

	* 在 label_table_config 設定 `sampling_rate`，在資料量很大的任務中，可以透過對原始資料抽樣有效地縮短運算時間
	* 在 feature_tables_config 設定 `included_tables`, `excluded_tables`，可以事先 1) 選取重要的資料表 2) 排除不必要的資料表 加快訓練流程
	* 在 profiling_table_config 設定 `use_profile_table`，使用別人已經計算過的 profiling table 資訊，節省運算時間

.. code-block:: python

    # 0. 搜尋條件設定 (config)
    feature_selection_runner_config = FeatureSelectionRunnerConfig(
        label_table_config=LabelTableConfig(
            full_table_name="default.label_table",
            target_id_column_names=["customer_id"],
            time_column_name="yyyymm",
            label_column_name="label",
            sampling_rate=0.1,
        ),
        feature_tables_config=FeatureTablesConfig(
            use_databases=["default_1", "default_2", "default_3"],
            included_tables=["default_1.table_a", "default_1.table_b", "default_2.table_a"]
            excluded_tables=["default_3.table_a"],
        ),
        profiling_table_config=ProfilingTableConfig(
            use_profile_table=True,
            profiling_table_prefix="tb_profiling",
            collect_new_profiling_info=True,
            output_profiling_db="default",
            output_profiling_table_suffix="my_profiling_test",
        ),
    )

2. 提高特徵搜尋品質的 config 設定
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

  * 在 label_table_config 設定 `positive_sampling_rate`，在資料不平衡的任務中，可以透過對原始資料進行重複取樣 (up sampling) 提高特徵搜尋品質
  * 在 feature_tables_config 設定 
    ::

      `upperbound_of_null_percentage_on_date_type`
      `upperbound_of_null_percentage_on_time_type`
      `upperbound_of_null_percentage_on_categorical_type`
      `upperbound_of_null_percentage_on_boolean_type`
      `upperbound_of_null_percentage_on_numerical_type`
      `upperbound_of_null_percentage_on_time_type`

    設定不同資料型別的欄位缺失值容忍比例。1 表示不管欄位有多少缺失值都拿來進行特徵搜尋，0 表示都沒有缺失值才會拿來進行特徵搜尋

.. code-block:: python

    # 0. 搜尋條件設定 (config)
    feature_selection_runner_config = FeatureSelectionRunnerConfig(
        label_table_config=LabelTableConfig(
            full_table_name="default.label_table",
            target_id_column_names=["customer_id"],
            time_column_name="yyyymm",
            label_column_name="label",
            positive_sampling_rate=0.5,
        ),
        feature_tables_config=FeatureTablesConfig(
            use_databases=["default_1", "default_2", "default_3"],
            upperbound_of_null_percentage_on_date_type=0.1,
            upperbound_of_null_percentage_on_time_type=0.1,
            upperbound_of_null_percentage_on_categorical_type=0.1,
            upperbound_of_null_percentage_on_boolean_type=0.1,
            upperbound_of_null_percentage_on_numerical_type=0.1,
        ),
        profiling_table_config=ProfilingTableConfig(
            output_profiling_db="default",
            output_profiling_table_suffix="my_profiling_test",
        ),
    )

執行 Tumblebug
-----------------------------------------
.. code-block:: python

    from tumblebug.feature_selection import FeatureSelectionRunner
    from tumblebug.feature_selection import models

    # 1. 特徵篩選
    feature_selection_runner = FeatureSelectionRunner(
        feature_selection_config=feature_selection_config
    )
    feature_selection_model = feature_selection_runner.fit()

    # 2. 產生特徵資料集
    key_table_config = KeyTableConfig(
        full_table_name="default.label_table", target_id_column_names=["customer_id"], time_column_name="yyyymm"
    )
    features_df = feature_selection_model.transfrom(key_table_config=key_table_config, level="first", n=30)

    # 3. 儲存特徵篩選結果
    path = "/path/to/model_dir"
    models.save(path, feature_selection_model)

    # 4. 讀取特徵篩選結果
    feature_selection_model = models.load("/path/to/model_dir")

