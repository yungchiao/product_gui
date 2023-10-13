# Lab Product GUI

A set of GUI for all Lab products.

## Project Home

https://gitlab.com/cathay-lab-ui-team/product-gui


## 專案結構與內容

- common: 共用的元件組, 包含 前端UI 和後端的共用模組
- tumblebug: 用於生成 Tumblebug 程式碼的 GUI 應用程式
- beaver: 用於生成 Beaver 2.0+ 設定包的 GUI 應用程式
- mole: 用於生成 Mole 設定檔的 GUI 應用程式
- automlab: 用於生成 AutoMLab 程式碼的 GUI 應用程式
- whale: 用於生成 Whale 設定包的 GUI 應用程式
- ci: 建置各個 GUI application 的 docker image 所需的 Dockfile; 以及與 DataStudio(KubeFlow) 整合所部署的 yaml
- portal-site: 產品入口網原始檔
- websites: 各自獨立的產品官方網站之原始檔


```

                                ┌───────────────┐                     
┌─────────────────────┐         │               │                     
│                     │         │   frontend    │                     
│       Common        │────┬────│     (Vue)     │◀─┬──┐               
│                     │    │    │               │  │  │               
└─────────────────────┘    │    └───────────────┘  │  │               
                           │                       │  │               
                           │                       Refer              
                           │    ┌───────────────┐  │  │               
                           │    │               │  │  │               
                           │    │    backend    │  │  │               
                           └────│   (Python)    │◀─┼──┼─────┬────┐    
                                │               │  │  │     │    │    
                                └───────────────┘  │  │     │    │    
                                                   │  │     │    │    
                                                   │  │     │    │    
                                ┌───────────────┐  │  │     │    │    
┌─────────────────────┐         │               │  │  │     │    │    
│                     │         │   frontend    │  │  │     │    │    
│      Tumblebug      │────┬────│     (Vue)     │──┘  │     │    │    
│                     │    │    │               │     │     │    │    
└─────────────────────┘    │    └───────────────┘     │  import  │    
                           │                          │     │    │    
                           │    ┌───────────────┐     │     │    │    
                           │    │               │     │     │    │    
                           │    │    backend    │     │     │    │    
                           └────│    (Flask)    │─────┼─────┘    │    
                                │               │     │          │    
                                └───────────────┘     │          │    
                                                      │          │    
                                                      │          │    
                                ┌───────────────┐     │          │    
┌─────────────────────┐         │               │     │          │    
│        Mole         │         │   frontend    │     │          │    
│      AutoMLab       │ ───┬────│     (Vue)     │─────┘          │    
│      Beaver...      │    │    │               │                │    
└─────────────────────┘    │    └───────────────┘             import  
                           │                                     │    
                           │                                     │    
                           │    ┌───────────────┐                │    
                           │    │               │                │    
                           │    │    backend    │                │    
                           └────│    (Flask)    │────────────────┘    
                                │               │                     
                                └───────────────┘                     


```

## 本地開發的流程

1. 以 **tumblebug** 為例, 到 /tumblebug/backend/
1. 建立 virtual env : `python3 -m venv venv` , 進入 venv: `source venv/bin/activate`
1. 呼叫 `make install-commons` 和 `python3 install -r requirements.txt` (通常只需要跑這一次)
1. 呼叫 `make run-dev` , 如果你是開發 data studio 的整合, 則改呼叫 `make run-dev-ds`
  1. 執行 unit test: `make test`
1. 到 /tumblebug/frontend
1. 呼叫 `npm run dev`
1. 瀏覽器訪問 `localhost:4400` 或是 `localhost:5173`(其他 product)

環境變數都可以在各字產品的 Makefile 中找到

## Build and Deploy

### 準備工具

- AWS CLI
- Docker 
- make
- kubectl

### Build 各個產品 

可以參照 `Makefile`

以 Tumblebug 為例子, 如果要建置跟 DataStudio 整合的 image :

到專案根目錄, 呼叫:
`make docker-build-gui-tumlebug-ds`

如果要建置獨立運行的 image, 則呼叫:

`make docker-build-gui-tumblebug-standalone`

其他的產品除了 Beaver 之外; 都是同樣的方式

### Deploy 到 AWS

注意: 只有 standalone 的 GUI 才能部署到 AWS, 呼叫:

Step 1 build image

`make docker-build-gui-tumblebug-standalone`

Step 2 取得認證

`make aws-ecr-auth` 

Step 3 上傳 image

`make docker-push-gui-tumblebug`


想一次做完可以用: 
`make all-tumblebug`

### Deploy Application 到 AWS AppRunner

登入 AWS Console
到 AWS AppRunner 下找到 對應的 service name, 以 Tumblebug 為例, GUI app 是 `tumblebugGUI-e60c84f`; 官網是 `webTumblebug`

- 選定 `tumblebugGUI-e60c84f` 
- 找到 `Configuration` 的頁籤
- 按下 Edit
- 找到 `Container image URI` ; 按下 `Browse` 選定你要的 image tag
- 確定
- service 會自動更新; 如果失敗也會自動 rollback
- 完成


### 部署到 DataStudio

到 `ci` 目錄下, 找到 `*-data-studio-deployment.yaml` , 以 tumblebug 為例:

- 修改: `containers.image: docker.io/rshiue/product-gui-tumblebug:d03deb8` 改為你要的 image
- 確認: `containers.env.name:DS_DEPLOYMENT` 的 value 是 `true`

然後使用 `kubectl apply -f tumblebug-data-studio-deployment.yaml` 即可

其他設定不要亂改, 除非你徵詢過 HY 的同意 :)

#### For Windows user 

Please follow the AWS ECR guide.
https://docs.aws.amazon.com/AmazonECR/latest/userguide/getting-started-cli.html

Make sure you've installed AWS CLI 2+.

###### Login  (windows with AWS CLI 2+)

First of all, to configure your CLI. You only have to do this once.
```shell
aws configure
```
Enter your KeyName and Secrets. 
If not working, ensure your key not expired.


Authenticate your Docker client. Yes, please ensure you've installed Docker as well.
Docker for desktop now supports Windows.

```shell
aws ecr get-login-password --region ap-northeast-1 | docker login --username AWS --password-stdin 404906229455.dkr.ecr.ap-northeast-1.amazonaws.com
```

When authentication completed, you can build the docker images, tag them and push.
You can read the Makefile for details of build scripts.