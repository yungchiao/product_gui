
test:
	$(info **** NOTE! You have to activate venv first. **** )
	pip install -e .
	python3 -m pytest -s  --log-cli-level=INFO --verbose


run-dev:
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=0f95c7ead2a30ca8f374da53ab2cb7c8d4d1d516ce85563780d4baf703c4589e \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
    python3 -m gunicorn -w 2 --bind 0.0.0.0:4400 --access-logfile - entrypoint:app

