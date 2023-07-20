# Common Web App Library


## Concept

Common library 要處理 user 共同行為，例如： session, cookie, authentication 等

## System Diagram

Each product has its own module. `Client<Service>` are components that interact with external services.
These clients are meant to be reused across different products.

In the Kubeflow context, remember any HTTP requests are controlled by Istio.

All produce-wise modules belongs to product's own namespace.
Others should be in `commons` namespace.

```
┌───────────────────────────────────────────────────────────────────┐
│                                                                   │
│                         External Services                         │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
                                  ▲                                  
                                  └────────────┐                     
┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─│─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐
                                               │                     
│     ┌───────────────────┐        ┌──────────────────────┐         │
      │                   │        │ ┌────────────────────┴─┐        
│     │  internal module  │   ┌───▶│ │  ┌───────────────────┴──┐    │
      │   (Flask...etc)   │───┘    │ │  │                      │     
│     │                   │        └─┤  │   Client<Service>    │    │
      └───────────────────┘          └──┤                      │     
│               ▲                       └──────────────────────┘    │
                │                                                    
└ ─ ─ ─ ─ ─ ─ ─ ┼ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
┌ ─ ─ ─ ─ ─ ─ ─ ┼ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐
                │                                                    
│     ┌───────────────────┐                                         │
      │                   │                                          
│     │    GUI Client     │                                         │
      │                   │                                          
│     └───────────────────┘                                         │
                                                                     
└ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
```


### API pattern

共同使用的 API Pattern：
`host/api/v1/user/{operation}/`

特定產品專用的 API:
`host/api/v1/{product_id}/?{var1=val1}&{var2=val2}`

### Authentication

Authentication 方法:
1. Kubeflow 的 user auth 

### Components

#### Flask
產品相關工作的 API server

#### K8S client

要跟 Kubeflow 整合，會用到 K8S 底層功能的 client API


### Code Generator

產生 Python Code 的產生器原型


## Build


## Test


## Deployment



# LICENSE

