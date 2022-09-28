# Tumblebug Backend Module

## 本地測試方法

### How-To: 啟動本地 Tumblebug API server

1. 建立 Python 虛擬環境(venv):
`python3 -m venv venv`

P.S. 這個步驟通常只需要執行一次


2. 進入 venv
打開 command line tool
`source venv/bin/activate`
應該要看到 (venv) 出現在命令列前端

3. 在 venv 安裝必要 python library, 之後的操作都要在 venv 中運行
`pip install -r requirements.txt`

P.S. 這個步驟通常只需要執行一次


4. 安裝共用模組
`make install-commons`

5. 啟動 local server
`make run-dev`

成功後應該可以看到如下 logs:
```
DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=f84ef3ed3001b0e744236c5c8b622533f5dd8d41a129ac235f46479fa6d9b58c \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
    python3 -m gunicorn -w 2 --bind 0.0.0.0:4400 --access-logfile - entrypoint:app
[2022-07-13 11:15:42 +0800] [36426] [INFO] Starting gunicorn 20.1.0
[2022-07-13 11:15:42 +0800] [36426] [INFO] Listening at: http://0.0.0.0:4400 (36426)
[2022-07-13 11:15:42 +0800] [36426] [INFO] Using worker: sync
[2022-07-13 11:15:42 +0800] [36429] [INFO] Booting worker with pid: 36429
[2022-07-13 11:15:42 +0800] [36430] [INFO] Booting worker with pid: 36430
2022-07-13 11:15:43,064 | api | INFO | API is creating by Config=<api.config mode=standalone env=development port=4400 enable_anonymous_use=True>
2022-07-13 11:15:43,084 | api | INFO | API is creating by Config=<api.config mode=standalone env=development port=4400 enable_anonymous_use=True>
```

6. 測試 API 
- HTTP-GET (暫時可用 GET, 以後是 POST): `http://localhost:4400/code/generate`
應該會出現測試用的 python code.

7. 其他 API
- 登入: HTTP-POST `http://localhost:4400/user/authenticate`
- 登出: HTTP-POST `http://localhost:4400/user/logout`

8. Troubleshooting

- 啟動 server 後，出現：`[ERROR] Connection in use: ('0.0.0.0', 4000)` : 進入 Makefile 改 `python3 -m gunicorn -w 2 --bind 0.0.0.0:4400...` 4400 改其他的 port number, i.e. 4433

- 啟動 server 時，`gunicorn`拋出找不到 module - `ModuleNotFound` 錯誤: 用 python module 命令 --- `python3 -m gunicorn` 的方式啟動

## Windows

需要安裝 `waitress`

啟動
`waitress-serve --host 127.0.0.1 --port 4400 tb_entrypoint:app`


### 測試

#### unit testings
啟動 `venv`
呼叫 `make test`