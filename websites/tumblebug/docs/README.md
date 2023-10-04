如何產生文件
====

1. 準備好 virtual environment [python venv](https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/#creating-a-virtual-environment) 
2. 安裝 sphinx

    `pip3 install -U sphinx`
3. 把 venv 的 site package 路徑加入到 sphinx 的 conf.py，這樣 autodoc 才能找到你的相依套件

    e.g. `sys.path.insert(0, os.path.abspath('../../venv/lib/python3.7/site-packages'))`
4. 安裝 Theme 

   `pip3 install sphinx-material`
5. 更改 ``conf.py``

   `html_theme = 'sphinx_material'`

6. 執行 `make`
7. 完成
