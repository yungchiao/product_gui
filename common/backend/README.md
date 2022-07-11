# Common Web App Library


## Concept

Common library 要處理 user 共同行為，例如： session, cookie, authentication 等


### API pattern

共同使用的 API Pattern：
`host/api/{operation}/`

特定產品專用的 API:
`host/api/{product_id}/?{var1=val1}&{var2=val2}`

### Components

#### Flask
給 GUI client 的 web server

#### K8S client
要跟 Kubeflow 整合，會用到 K8S client API


### Code Generator

產生 Python Code 的產生器原型


## Build


## Test


## Deployment



# LICENSE

