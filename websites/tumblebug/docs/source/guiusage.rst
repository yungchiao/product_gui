**圖形化使用者介面(GUI)**
==================================

現在 Tumblebug 支援 UI 操作了！您可以利用介面幫您產生 Tumblebug 的程式碼，再貼到 Jupyter Notebook（或下載使用），
省去您了解 Tumblebug API 的時間喔。

安裝 GUI
----------------------------

Lab 提供 Docker Image 讓您可以直接運行這個 GUI。
歡迎聯繫 Tumblebug 開發團隊喔 (square.h@cathayholdings.com.tw) 


建立新的 Tumblebug 專案
----------------------------

設定專案名稱，專案名稱僅作為識別而已，不會影響到任何您的環境。
您也可以上傳先前輸出的程式碼檔案(Python)，UI 可以自動匯入對應的設定值，您不需要重複輸入了喔！

.. image:: _static/gui/tb-ui-1.png
    :alt: project name
    :align: center
    


設定您的預測目標
----------------------------

設定您的預測標籤的位置，並且設定要 Join 的客戶資料或是其他識別資料

.. image:: _static/gui/tb-ui-3.png
    :alt: label 資料表設定
    :align: center
    

客戶資料 和 時間區間 (partition)

.. image:: _static/gui/tb-ui-3-2.png
    :alt: label 資料表設定
    :align: center
    


設定您的搜尋範圍與資料統計
----------------------------

在搜尋前， Tumblebug 會對所有資料表做 **統計指標計算** ，可以加速後續的分析。您可以針對專案需求，選擇要產生的統計指標資料表，或者參照以往計算過的，甚至別人的。

再來，設定範圍以及許多門檻值，協助您優化搜尋結果，Tumblebug 將資料型別分開設定，您可以自由設定。

.. image:: _static/gui/tb-ui-4.png
    :alt: scopes of search
    :align: center
    

設定要搜尋的資料庫名稱和資料表名稱

.. image:: _static/gui/tb-ui-4-2.png
    :alt: database and table names
    :align: center


可以設定欄位篩選的條件，排除效用不高的特徵

.. image:: _static/gui/tb-ui-4-3.png
    :alt: the filters for better search result or fine-tunes
    :align: center



設定您的 Spark 環境資源
----------------------------

設定 Spark 的分散處理所需資源。

請注意此設定最終會尊重底層的環境設定，如果有疑問，可以洽詢系統管理員。

.. image:: _static/gui/tb-ui-2.png
    :alt: spark configurations
    :align: center
    


產生原始碼
----------------------------

輸出 Tumblebug 原始碼

.. image:: _static/gui/tb-ui-5-1.png
    :alt: export code snippets
    :align: center


可以選擇下載或是複製貼上

.. image:: _static/gui/tb-ui-5-2.png
    :alt: export code snippets
    :align: center
    



