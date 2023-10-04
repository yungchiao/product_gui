.. rst-class:: hide-header

.. image:: _static/tumblebug-banner.png
    :alt: Tumblebug: Automation is All You Need.
    :align: center
    :target: http://tumblebug.com

歡迎使用 Lab 研發的 Tumblebug：大規模自動化特徵搜尋工具。這裏描述完整的使用方法與進階用法，並提供簡單使用範例。目前只提供給
國泰集團內部員工使用，有任何建議歡迎來電或找我們聊聊喔！


Tumblebug 小知識
---------------------------------

.. image:: _static/tumblebug-vision.png
    :alt: Tumblebug story
    :align: center
    :target: http://tumblebug.com
    :width: 500px



Tumblebug 架構
----------------------------------
利用以下三種類型資料表，來完成特徵搜尋任務

* Label Table

::

    根據使用者的問題定義，預先準備好的資料表，提供給 Tumblebug 作為特徵搜尋的依據

* Feature Table

::

    存在於國泰內部的資料表，包含各種潛在有用的特徵

* Profiling Table

::
    
    Tumblebug 針對 Feature Table 進行統計指標計算產生的彙整資料表，用於加快特徵搜尋速度

.. image:: _static/tumblebug-struct.gif
    :alt: Tumblebug story
    :align: center
    :target: http://tumblebug.com
    :width: 500px


使用手冊
--------

提供詳細安裝步驟與使用教學，不論是初階使用者或是進階使用者都可以找到最適合自己的方式來使用 Tumblebug！

.. toctree::
   :maxdepth: 2

   design
   installation
   quickstart
   advancedusage
   config_setting
   guiusage


API 文件
-------------

了解類別與方法、屬性等細節

.. toctree::
   :maxdepth: 2

   api


開發團隊
--------

- Square Huang (square.h@cathayholdings.com.tw)
- Eric Lai (ericlai@cathayholdings.com.tw)
- Jason Lin (LinJasonCH@cathayholdings.com.tw)
- Eric Wang (Eric_Wang@cathayholdings.com.tw)
