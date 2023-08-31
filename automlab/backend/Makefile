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
	APP_SECRET_KEY=61b160580f5c027e09125512e23b5ce1f51c4259bf60f6fc286a9c95b0370a7f \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
	DOC_API_PRODUCT_NAME=aml \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - aml_entrypoint:app --timeout 240


run-dev-ds:
	pip install -e .
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_DISABLE_AUTH=True \
	DS_DEPLOYMENT=True \
	APP_SECRET_KEY=61b160580f5c027e09125512e23b5ce1f51c4259bf60f6fc286a9c95b0370a7f \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
	DOC_API_HOST=http://data-studio-api-server-kubeflow.apps-crc.testing \
	DOC_API_NAMESPACE=demo \
	DOC_API_PRODUCT_NAME=aml \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - aml_entrypoint:app --timeout 240


