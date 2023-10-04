====================
**詳細 Config 設定**
====================

這邊針對每個 Config 參數做介紹，如果進階設定不能滿足你的使用需求，可以參考這邊的解釋來讓你的 Tumblebug 更快更好。

* 註： 有 * 欄位表示必填！


特徵篩選 - Spark Config 設定
=======================================================

幫助你調整 spark 的資源配置，加快 Tumblebug 搜尋速度。更多用法可以參考 `Spark Config 設定 <https://spark.apache.org/docs/2.4.6/configuration.html#spark-properties>`_ 了解更多訊息。

======================== ======== =============================
參數名稱                   默認值   參數意義                       
======================== ======== =============================
spark.driver.cores       1        設定 driver 的 core 數量       
spark.driver.memory      1g       設定 driver 的 memory 大小     
spark.executor.memory    1g       設定 executor 的 memory 大小   
spark.executor.instances (None)   設定 executor 的 instances 數量
======================== ======== =============================


特徵篩選 - Label Table Config 設定
=======================================================

設定 Label Table 的相關資訊，讓 Tumblebug 可以根據設定進行特徵篩選。更多細節可以參考 :doc:`api` 。

======================== ======== =========================================================
參數名稱                  默認值    參數意義                       
======================== ======== =========================================================
full_table_name *        (None)   進行特徵篩選的目標資料表，須包含 DB 名稱。例如： "db1.my_table"。       
target_id_column_names * (None)   蒐集資料需要的 id 欄位名稱，將以此欄位 join 資料，可為一個或多個，
                                  例如：["id_1", "id_2"]。注意 Tumblebug 只會蒐集具有使用者設定
                                  之 id 欄位的資料表。    
time_column_name         "yyyymm" 目標資料集標註時間區間 (partition) 的欄位名稱。例如："yyyymm"。   
label_column_name        "label"  目標資料集的標籤欄位，例如："label"。欄位應只有 [0,1] 數值。
sampling_rate            0.1      針對特徵篩選資料表的抽樣比率，範圍介於 (0, 1]，設定為 1 則不抽樣。
                                  當資料量較大時，通常會使用抽樣，使 Tumblebug 大幅加速。
positive_sampling_rate   0.5      遇到資料不平衡 (Imbalanced Data) 問題時，可以針對特徵篩選資料表的
                                  正樣本進行抽樣(或重複抽樣)，使正樣本比率達到目標設定。應設定為 0 
                                  至 0.5 的 float 值，設定為 None 則不抽樣。
======================== ======== =========================================================


特徵篩選 - Feature Table Config 設定
=======================================================

設定 Feature Table 的相關資訊，讓 Tumblebug 可以根據設定提高特徵品質。更多細節可以參考 :doc:`api` 。

===================================================== ======= =========================================================
參數名稱                                               默認值   參數意義                       
===================================================== ======= =========================================================
use_databases *                                       (None)  欲搜尋之資料庫 (DB) 列表，Tumblebug 只針對填入的資料庫進行搜尋。       
included_tables *                                     (None)  欲搜尋之資料表列表，應包含 db_name, table_name。若有設定，則只搜
                                                              尋指定資料表。反之若為 None，則使用所有可用之資料表。    
excluded_tables *                                     (None)  欲排除之資料表列表，應包含 db_name, table_name。若有設定，則不搜
                                                              尋指定資料表，節省計算時間。註：出現在 included_tables 的 DB 不
                                                              應出現在 excluded_tables。
max_num_df_per_selection                              20      特徵篩選時每組最大的資料表數量，預設值為 20，最低為 1。Tumblebug 進行特徵篩
                                                              選時會透過分組執行的方式進行加速，但每組資料表過多可能導致記憶體不足
                                                              (OOM)，若頻繁發生 OOM 問題，可以試著降低該數值，但可能因此增加運算
                                                              時間。
upperbound_of_null_percentage_on_date_type            0.9     date 類型欄位可容忍的 null 比率，超過則會被過濾掉, 不納入特徵搜尋
                                                              流程。範圍介於 (0, 1]。
upperbound_of_null_percentage_on_time_type            0.9     time 類型欄位可容忍的 null 比率，超過則會被過濾掉, 不納入特徵搜尋
                                                              流程。範圍介於 (0, 1]。
upperbound_of_null_percentage_on_categorical_type     0.9     categorical 類型欄位可容忍的 null 比率，超過則會被過濾掉, 不納入
                                                              特徵搜尋流程。範圍介於 (0, 1]。
upperbound_of_null_percentage_on_numerical_type       0.9     numerical 類型欄位可容忍的 null 比率，超過則會被過濾掉, 不納入特
                                                              徵搜尋流程。範圍介於 (0, 1]。
upperbound_of_distinct_percentage_on_categorical_type 0.5     categorical 欄位的最高相異值比率門檻，超過則會被過濾掉, 不納入特
                                                              徵搜尋流程。相異質比率很高代表類別數量很多，對於分類問題通常助益較小
                                                              ，可以忽略。範圍介於 (0, 1]。
upperbound_of_distinct_count_on_categorical_type      50      categorical 欄位的最高相異類別數門檻，超過則會被過濾掉，不納入特
                                                              徵搜尋流程。考慮到 Tumblebug 效能，最高設定數目只有 100。如果設定
                                                              為 0，則不取用任何類別型欄位。
===================================================== ======= =========================================================


特徵篩選 - Profiling Table Config 設定
=======================================================

設定 Profiling Table (統計指標表) 的相關資訊，讓 Tumblebug 可以根據設定加快速度。更多細節可以參考 :doc:`api` 。

=============================== ============== ============================================================
參數名稱                         默認值          參數意義                       
=============================== ============== ============================================================
use_profile_table               True           是否使用已存在的 profiling table 作為參照，若設定為 True 則使用
                                               他人/自己 過去所計算的 profiling table 資訊，加快 Tumblebug 運
                                               算速度。       
reference_profiling_tables      [ ]            欲使用的參照表，如為 None 則使用所有具有特定前贅字的 profiling 
                                               table。例如：['btmp_cmd.tb_profiling_user1', 
                                               'btmp_cmd.tb_profiling_user2']，則使用這兩張 profiling table  
profiling_table_prefix          "tb_profiling" 設定 profiling table 前贅字，會影響 profiling table 搜尋結果，
                                               不建議一般使用者改動。
collect_new_profiling_info      True           除了現有的 profiling table 資訊，是否還計算新的資訊。包含以下情境

                                               - `use_profile_table=True, collect_new_profiling_info=False`
                                               只利用過去已有的資訊，花費時間最短
                                               - `use_profile_table=True, collect_new_profiling_info=True`
                                               利用過去已有的資訊，並額外計算不存在過去 profiling table 的資訊，
                                               花費時間中等
                                               - `use_profile_table=False, collect_new_profiling_info=True`
                                               重新計算所有 profiling table 的資訊，花費時間最長 
output_profiling_db *           (None)         profiling table 欲輸出的 database。
output_profling_table_suffix *  (None)         profiling table 欲輸出的資料表名稱。
=============================== ============== ============================================================


特徵篩選 - Algorithm Config 設定
=======================================================

設定 Tumblebug 演算法細節，優化特徵篩選表現。強烈不建議一般使用者調整，若需更改，請詳細理解參數說明。更多細節可以參考 :doc:`api` 。

============================= ======= ============================================================
參數名稱                       默認值   參數意義                       
============================= ======= ============================================================
use_num_quantiles             30      特徵篩選時，演算法會透過前處理得到的欄位 quantile 資訊，將連續型的欄位
                                      轉為離散型。可以透過此參數進一步縮減 quantile 個數，達到減少轉換後類別
                                      個數的目的。基本上較少 quantile 數可以增加執行速度，但太少的 quantile
                                      數可能有不夠精準的問題。最低值為 4，最高不建議超過 100。    
min_label_su                  0.1     **特徵篩選時，第一階段篩選會針對特徵與 y (label) 計算指標，並只保留指標
                                      大於此參數的欄位。提高此值可以加速演算法進行，但亦會減少回傳的特徵數量，
                                      某些較難預測的標籤，甚至可能回傳 0 個特徵。此時便可以考慮降低此參數的數
                                      值。**
second_filter_early_stopping  3       特徵篩選時，第二階段篩選會針對特徵之間計算指標，並移除相關度高的冗余特
                                      徵。二階篩選會依據資料特性，進行多次的篩選，若想要提高運行速度，可以考
                                      慮設定二階篩選上限次數，以避免不需要的計算開銷。若不需使用二階篩選結果
                                      ，則可將此參數設為 0。

raise_if_any_table_fail_load  True    在 selection 階段，每組會 join 多張資料表。此階段各別資料表可能因
                                      為不同因素無法取得，而演算法仍可略過該資料表得到部分結果。

                                      - 若設定 `True`，則演算法會在任何資料表失敗時立刻中止運算，並進行
                                        retry。若最後一次 retry 仍失敗則會回傳部分成功的結果。
                                      - 若設定 `False`，則演算法會忽略部分失敗的資料表，並直接回傳部分成
                                        功的結果。不過，若是 selection 完全失敗，仍會進入 retry 流程。
raise_if_any_table_fail_join  True    在 selection 階段，每組會 join 多張資料表。此階段各別資料表可能因
                                      為不同因素無法取得，而演算法仍可略過該資料表得到部分結果。
                                      
                                      - 若設定 `True`，則演算法會在任何資料表失敗時立刻中止運算，並進行
                                        retry，若最後一次 retry 仍失敗則會回傳部分成功的結果。
                                      - 若設定 `False`，則演算法會忽略部分失敗的資料表，並直接回傳部分
                                        成功的結果。不過，若是 selection 完全失敗，仍會進入 retry 流程。

============================= ======= ============================================================


特徵產表 - Key Table Config 設定
=======================================================

完成特徵篩選的步驟之後，需要設定 Key Table Config，讓 Tumblebug 能根據設定產出最終的搜尋特徵表。更多細節可以參考 :doc:`api` 。

======================== ======== ============================================================
參數名稱                  默認值    參數意義                       
======================== ======== ============================================================
full_table_name *        (None)   進行特徵產表的目標資料表，須包含 DB 名稱。例如： 'db1.my_table'。跟
                                  Label Table 的設定相同。
target_id_column_names * (None)   蒐集資料需要的 id 欄位名稱，將以此欄位 join 資料，可為一個或多個，
                                  例如：["id_1", "id_2"]。跟 Label Table 的設定相同。   
time_column_name         "yyyymm" 目標資料集標註時間區間 (partition) 的欄位名稱。例如："yyyymm"。跟
                                  Label Table 的設定相同。   
======================== ======== ============================================================


簡單範例
=======================================================
.. code-block:: python

    # 載入必要套件
    from tumblebug.feature_selection import FeatureSelectionRunner
    from tumblebug.feature_selection.config import (
        AlgorithmConfig, 
        FeatureSelectionRunnerConfig, 
        FeatureTablesConfig, 
        LabelTableConfig, 
        ProfilingTableConfig,
    )

    # 客製化搜尋條件
    custome_feature_selection_config = FeatureSelectionRunnerConfig(
        label_table_config=LabelTableConfig(
            full_table_name="default.label_table",
            target_id_column_names=["customer_id"],
            time_column_name="yyyymm",
            label_column_name="label",
            sampling_rate=1,
            positive_sampling_rate=None,
        ),
        feature_tables_config=FeatureTablesConfig(
            use_databases=["default_1", "default_2", "default_3"],
            included_tables=["default_1.table_a", "default_1.table_b", "default_2.table_a"]
            excluded_tables=["default_3.table_a"],
            upperbound_of_null_percentage_on_date_type=1.0,
            upperbound_of_null_percentage_on_time_type=1.0,
            upperbound_of_null_percentage_on_categorical_type=1.0,
            upperbound_of_null_percentage_on_boolean_type=1.0,
            upperbound_of_null_percentage_on_numerical_type=1.0,
            upperbound_of_distinct_percentage_on_categorical_type=1.0,
            upperbound_of_distinct_count_on_categorical_type=100,
        ),
        profiling_table_config=ProfilingTableConfig(
            use_profile_table=True,
            collect_new_profiling_info=True,
            output_profiling_db="db_profiling_new_info",
            profiling_table_prefix="tb_profiling_t1_t4",
            output_profiling_table_suffix="test_runner_table",
        ),
        algorithm_config=AlgorithmConfig(
            num_quantiles=4,
            min_label_su=0.0,
        ),
    )
    # 客製化 spark config
    custom_spark_config = {"spark.executor.instances": "2"}

    # 進行 Tumblebug 特徵搜尋
    feature_selection_runner = FeatureSelectionRunner(
        feature_selection_config=custome_feature_selection_config, 
        spark_config=custom_spark_config
    )
    feature_selection_model = feature_selection_runner.fit()

    # 設定 key table config 用來產出特徵搜尋資料表，記得設定要跟隨 label_table_config
    key_table_config = KeyTableConfig(
        full_table_name="default.label_table", target_id_column_names=["customer_id"], time_column_name="yyyymm"
    )
    ## 可以額外設定生成特徵表的特徵數量
    features_df = feature_selection_model.transfrom(key_table_config=key_table_config, level="first", n=30)