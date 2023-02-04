# Beaver API

API 詳細說明:

https://gitlab.com/cathay-lab-ui-team/product-gui/-/wikis/API-%E6%96%87%E4%BB%B6#beaver
# Build(DEV)

1.
`make install-commons`

1. Add env vars if you're developing with k8s integration(OC)
e.g.
`export OC_LOGIN_ENDPOINT=https://api.csc.ivan-beaver-test.cfhlab.studio:6443`

and

`export OC_LOGIN_CREDENTIALS=PASSWORD`

Ensure you've toggle `K8S_ENALBED=true` in the makefile.

2.
`make run-dev`

3. 訪問 http://localhost:4400 

# Test

run" `make test`

or for dev friendly. 
run:
`pytest tests/ -s -o log_cli=true --log-cli-level=DEBUG`