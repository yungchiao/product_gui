# Whale API

API 詳細說明:

https://gitlab.com/cathay-lab-ui-team/product-gui/-/wikis/API-%E6%96%87%E4%BB%B6#whale
# Build(DEV)

1.
`make install-commons`

2.
`make run-dev`

3. 訪問 http://localhost:4400 

# Test

run" `make test`

or for dev friendly. 
run:
`pytest tests/ -s -o log_cli=true --log-cli-level=DEBUG`