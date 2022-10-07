install-commons:
	$(info **** NOTE! You have to activate venv first. **** )
	cd ../../common/backend && pip install -e .

test: install-commons
	pip install -e .
	python3 -m pytest -s --log-cli-level=INFO --verbose


clean-venv:
	deactivate
	rm -rf venv

run-dev:
	pip install -e .
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=7cf83d7b1da73d3b72686de50de895fd4d2426fc2658c9e2dc18adb691c799e2 \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - mole_entrypoint:app



