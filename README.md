# Lab Product GUI

A set of GUI for all Lab products.

## Project Home

https://gitlab.com/cathay-lab-ui-team/product-gui


## Structure

- common: a collection of shared libraries or components.
- tumblebug: GUI or backend server module specific for Tumblebug.
- beaver
- ... 


```
┌───────────────┐               ┌───────────────┐                      
│    lab-ui     │          ┌────│   frontend    │                      
└─┬─────────────┘          │    └───────────────┘                      
  │                        │                                           
  │   ┌───────────────┐    │    ┌───────────────┐                      
  ├───│    common     │────┴────│    backend    │                      
  │   └───────────────┘         └───────────────┘     ┌───────────────┐
  │                                                ┌──│  Vue project  │
  │   ┌───────────────┐         ┌───────────────┐  │  └───────────────┘
  ├───│   tumblebug   │────┬────│   frontend    │──┘                   
  │   └───────────────┘    │    └───────────────┘                      
  │                        │                                           
  │   ┌───────────────┐    │    ┌───────────────┐                      
  ├───│    beaver     │    └────│    backend    │──┐                   
  │   └───────────────┘         └───────────────┘  │                   
  │                                                │  ┌───────────────┐
  │   ┌───────────────┐                            └──│  Product API  │
  ├───│     whale     │                               └───────────────┘
  │   └───────────────┘                                                

```


## Build and Deploy

### build docker images and deploy
please read Makefile.

#### For Windows user 

Please follow the AWS ECR guide.
https://docs.aws.amazon.com/AmazonECR/latest/userguide/getting-started-cli.html

Make sure you've installed AWS CLI 2+.

# Login  (windows with AWS CLI 2+)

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