# Buildscript for product GUI image

## The Folder Structure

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
  ├───│   tumblebug   │────┬────│   frontend    │──┤                   
  │   └───────────────┘    │    └───────────────┘  │  ┌───────────────┐
  │                        │                       └──│ Flask Project │
  │   ┌───────────────┐    │    ┌───────────────┐     └───────────────┘
  ├───│    beaver     │    └────│    backend    │──┐                   
  │   └───────────────┘         └───────────────┘  │                   
  │                                                │  ┌───────────────┐
  │   ┌───────────────┐                            └──│  Product API  │
  ├───│     whale     │                               └───────────────┘
  │   └───────────────┘                                                

```

## Build Steps

1. compile WSGI web server (Gunicorn)

install **gunicorn**


1. compile web api (Flask)
```
REQUIRES = [
    "Flask >= 1.1.1",
    "Flask-API >= 2.0",
    "kubernetes >= 10.0.1, < 11.0.0",
    "requests >= 2.22.0",
    "urllib3 >= 1.25.7",
    "Werkzeug >= 0.16.0",
    "Flask-Cors >= 3.0.8",
]
```

1. compile frontend project: Vue project

execute: `vite build`

1. deploy Vue project into web server 

```
COPY ./tensorboards/backend/app/ ./app ==> web api build
COPY ./tensorboards/backend/entrypoint.py . ==> the final entry point for Docker image
COPY ./tensorboards/backend/Makefile . ==> the script to run local tests

COPY --from=frontend /src/dist/ /src/app/static/  ==> serve Vue dist on Flask, no vite server

```


1. inject api endpoint into vue project, in order to connect vue and web api

**entrypoint.py** can do this.

1. run tests
```
    install-deps:
        cd ../../common/backend && pip install -e .

    run:
        gunicorn -w 3 --bind 0.0.0.0:5000 --access-logfile - entrypoint:_app

    run-dev:
        UI_FLAVOR=default \
        BACKEND_MODE=dev \
        APP_PREFIX=/ \
        APP_SECURE_COOKIES=False \
        gunicorn -w 3 --bind 0.0.0.0:5000 --access-logfile - entrypoint:app
```


1. make docker image
run **docker** commands


1. upload docker image to registry
run **docker** commands

1. deploy docker image to Google Cloud Run to demo

run **GCP** commands
