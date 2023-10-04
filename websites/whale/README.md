Official Website of Beaver
=============================
Beaver 的官方網站

Prerequisites
-------------

- AWS CLI 2.9.43 or later
- Docker 20.10.7 or later
- Python 3.7.3 or later
- GNU Make 4.2.1 or later
- Node.js 14.17.0 or later

Preview
-------

`make preview` (http://localhost:8080)

一鍵部署
----------------
執行: `make all` 即可


 Step by Step, Build and Deploy
-------------------------------

`make copy-doc`

`make build`

`make aws-ecr-auth`

`make aws-deploy-image`

`make aws-deploy-apprunner`

等待 app runner 更新完成 ...

即可訪問 https://beaver.cfhlab.studio 
