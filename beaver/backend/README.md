# Beaver API

API 詳細說明:

https://gitlab.com/cathay-lab-ui-team/product-gui/-/wikis/API-%E6%96%87%E4%BB%B6#beaver

# Maintainance
`sample` 目錄下的檔案結構跟 mcctl (beaverctl) 有依賴，當 mcctl 自動產製的檔案結構有變化時，這個目錄需要同步更新。

2023-03-17 當前的 API 取消了直連 k8s 做 mcctl init 的程序。

# Build(DEV)

1.
`make install-commons`

1. Add env vars if you're developing with k8s integration(OC)
e.g.
`export OC_LOGIN_ENDPOINT=https://api.csc.ivan-beaver-test.cfhlab.studio:6443`

and

`export OC_LOGIN_CREDENTIALS=PASSWORD`

Ensure you've toggle `K8S_ENALBED=true` in the makefile.

To test the share link(S3 bucket) function, you need to export S3 keys as well:

`export S3_ACCESS_KEY=KEY1`

and 

`export S3_SECRET_KEY=KEY2`

2.
`make run-dev`

3. 訪問 http://localhost:4400 

# Test

run" `make test`

or for dev friendly. 
run:
`pytest tests/ -s -o log_cli=true --log-cli-level=DEBUG`