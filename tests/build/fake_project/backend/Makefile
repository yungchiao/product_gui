SHELL=bash

install-deps:
	pushd ../../../../common/backend && \
	pip --version
	# popd
	pip install -r requirements.txt

run-dev:
	UI_FLAVOR=default \
	BACKEND_MODE=dev \
	APP_PREFIX=/ \
	APP_SECURE_COOKIES=False \
	FLASK_ENV=development \
	gunicorn -w 3 --bind 0.0.0.0:5001 "app.entrypoint:app"
