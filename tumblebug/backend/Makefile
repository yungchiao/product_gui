install-commons:
	$(info **** NOTE! You have to activate venv first. **** )
	cd ../../common/backend && pip install -e .

test: install-commons
	pip install -e .
	pip install pytest
	python3 -m pytest -s --log-cli-level=INFO --verbose


clean-venv:
	deactivate
	rm -rf venv

run-dev:
	pip install -e .
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=f84ef3ed3001b0e744236c5c8b622533f5dd8d41a129ac235f46479fa6d9b58c \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - tb_entrypoint:app --timeout 240

run-dev-ds:
	pip install -e .
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=f84ef3ed3001b0e744236c5c8b622533f5dd8d41a129ac235f46479fa6d9b58c \
	APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
	APP_DISABLE_AUTH=True \
	DS_DEPLOYMENT=True \
	DOC_API_HOST=http://data-studio-api-server-kubeflow.apps-crc.testing \
	DOC_API_NAMESPACE=demo \
	DOC_API_PRODUCT_NAME=tb \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - tb_entrypoint:app --timeout 240




