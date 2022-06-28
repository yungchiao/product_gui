FRONTEND_DIR := ./frontend/fake-ui-project
FRONTEND_DIST_DIR := ${FRONTEND_DIR}/dist
BACKEND_DIR := ./backend/
BACKEND_STATIC_DIR := ${BACKEND_DIR}/app/static

build-frontend:
	cd ${FRONTEND_DIR}; npm install && npm run build;
	
build-backend:
	cd ${BACKEND_DIR}; pip3 install -r requirements.txt;

deploy-frontend:
	cp -rv ${FRONTEND_DIST_DIR} ${BACKEND_STATIC_DIR}

clean-all: 
	rm -rv ${BACKEND_STATIC_DIR}
	rm -rv ${FRONTEND_DIST_DIR}

run-dev:
	UI_FLAVOR=default \
	BACKEND_MODE=dev \
	APP_PREFIX=/ \
	APP_SECURE_COOKIES=False \
	FLASK_ENV=development \
	cd ${BACKEND_DIR}; gunicorn -w 3 --bind 0.0.0.0:5001 "app.entrypoint:app"

all: build-frontend build-backend deploy-frontend run-dev
