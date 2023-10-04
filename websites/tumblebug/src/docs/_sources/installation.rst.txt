==========
**安裝**
==========


環境需求
============

 - 必須具備 Python 3.6 以上
 - 必須具備 Spark 2.4.0 以上


行內 HAP 內安裝方法
===========================

前置作業
------------------

透過 `pip install` 指令安裝，由於 HAP 環境是封閉的網路，你必須手動加上套件的伺服器位址 (連到 Nexus 環境)，如下所示

.. code-block:: sh

   # pip 安裝設定
   pip config set global.index-url http://88.8.63.50:8081/repository/pypi-group/simple/
   pip config set global.trusted-host 88.8.63.50
   pip config set global.timeout 1000

   # 建立目標資料夾
   # Example: mkdir /workpool/lab/tumblebug/tumblebug_uat
   mkdir /[你要設定的資料夾路徑]/[你的資料夾名稱]

其中 ``88.8.63.50:8081`` 是 **銀行的 Production Nexus Sever**

兩種安裝情境
------------------

1. 自建 Jupyter 環境
^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. code-block:: sh

   # 複製 tumblebug 程式到指定資料夾
   scp 桌機/git/tumblebug [你的員編帳號]@edge_server_ip:/[你要設定的資料夾路徑]/[你的資料夾名稱]/

   # 移動到指定資料夾下, 建立虛擬環境
   cd /[你要設定的資料夾路徑]/[你的資料夾名稱]
   virtualenv venv 

   # 啟動虛擬環境, 並安裝 Tumblebug
   source venv bin/activate
   pip install tumblebug/


2. 建立 Rocket 的 Jupyter 環境
^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^

.. code-block:: sh

   # 假設 Rocket 已經放在指定資料夾下, 存在名為 rocket 的資料夾 
   # 複製 tumblebug 程式到指定資料夾
   scp 桌機/git/tumblebug [你的員編帳號]@edge_server_ip:/[你要設定的資料夾路徑]/[你的資料夾名稱]/rocket

   # 移動到指定資料夾下, 建立環境
   cd /[你要設定的資料夾路徑]/[你的資料夾名稱]/rocket
   ./build_tools/build.sh -b -j happrod 

   # 啟動虛擬環境, 並安裝 Tumblebug
   source venv bin/activate
   pip install tumblebug/


主要依賴套件
------------

這些套件會隨著安裝 Tumblebug 時安裝到你的機器

* `pyspark`_ 分散式運算架構 Spark 的 Python 介面，由 Databricks 維護開發
* `pydeequ`_ 由 AWS 開發的資料品質工具，協助我們計算每張資料表的欄位統計指標


.. _pyspark: https://spark.apache.org/docs/latest/api/python/getting_started/index.html
.. _pydeequ: https://github.com/awslabs/python-deequ



