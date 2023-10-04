**簡易使用方法**
============

這裡我們展現最簡單、易學的使用方法，可以讓你儘快根據現有的 Label Table 進行一套完整的特徵搜尋，並得到最終可供分析建模的特徵資料表！
如果還沒安裝，可以按照文件 :doc:`installation` 先安裝 Tumblebug 到你的機器喔！


基本流程
----------------------------

.. code-block:: python

    from tumblebug.feature_selection import FeatureSelectionRunner
    from tumblebug.feature_selection import models
    from tumblebug.feature_selection.config import (
        AlgorithmConfig,
        FeatureSelectionRunnerConfig,
        FeatureTablesConfig,
        LabelTableConfig,
        ProfilingTableConfig,
    )

    # 0. 搜尋條件設定 (config)
    feature_selection_config = FeatureSelectionRunnerConfig(
        label_table_config=LabelTableConfig(
            full_table_name="default.label_table",
            target_id_column_names=["customer_id"],
            time_column_name="yyyymm",
            label_column_name="label",
        ),
        feature_tables_config=FeatureTablesConfig(
            use_databases=["default"],
        ),
        profiling_table_config=ProfilingTableConfig(
            output_profiling_db="default",
            output_profiling_table_suffix="my_profiling_table",
        ),
    )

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

    features_df.show()

    +-----------+------+---------------------+--------------------+--------------------+
    |customer_id|yyyymm|db1-table1-categ_col1|db1-table1-date_col1|db2-table2-time_col1|
    +-----------+------+---------------------+--------------------+--------------------+
    |        c03|202101|             Categ_13| 2021/01/12 00:00:03| 2021/01/21 00:00:03|
    |        c02|202101|             Categ_12| 2021/01/12 00:00:02| 2021/01/21 00:00:02|
    |        c01|202101|             Categ_11| 2021/01/12 00:00:01| 2021/01/21 00:00:01|
    +-----------+------+---------------------+--------------------+--------------------+

    # 3. 儲存特徵篩選結果
    path = "/path/to/model_dir"
    models.save(path, feature_selection_model)

    # 4. 讀取特徵篩選結果
    feature_selection_model = models.load("/path/to/model_dir")

這麼短的 code 做了什麼？

0.  必須設定搜尋條件 ``FeatureSelectionRunnerConfig``

    * LabelTableConfig: 指定 Label Table 的欄位名稱，是否抽樣等等
    * FeatureTablesConfig: 指定搜尋 Databases，額外選取、排除條件等等
    * ProfilingTableConfig: 設定 profiling table 的輸出位置，進階參照條件等等
    * 更多進階 Config 使用方式，請參考 :doc:`advancedusage` 或是 :doc:`config_setting` 查詢

1.  執行特徵篩選
2.  根據執行結果，從設定好的 Key Table 蒐集我們找出的特徵，產生特徵資料表
3.  (選用) 可以儲存本次特徵搜尋結果，以利後續重複使用
4.  (選用) 可以讀取之前特徵搜尋結果，節省不必要的重複搜尋


特徵搜尋報表
----------------
報表資訊儲存在 `3. 儲存特徵篩選結果` 設定的路徑。包含訓練時間長度、特徵數、特徵名稱等等資訊

1. .txt 格式
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. image:: _static/tumblebug-report-txt.png
    :alt: tumblebug report txt
    :align: center



2. .html 格式
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

前 20 大重要特徵與搜尋範圍

.. image:: _static/report/tb-report-1-0.png
    :alt: tumblebug report html
    :align: center


搜尋細節

.. image:: _static/report/tb-report-1-1.png
    :alt: tumblebug report html
    :align: center


特徵搜尋結果列表

.. image:: _static/report/tb-report-2.png
    :alt: tumblebug report html
    :align: center

搜尋紀錄

.. image:: _static/report/tb-report-3.png
    :alt: tumblebug report html
    :align: center

特徵重要性

.. image:: _static/report/tb-report-4.png
    :alt: tumblebug report html
    :align: center