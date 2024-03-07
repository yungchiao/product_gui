install-commons:
	$(info **** NOTE! You have to activate venv first. **** )
	cd ../../common/backend && pip install -e .

test: install-commons
	pip install -e .
	python3 -m pytest -s --log-cli-level=INFO --verbose


clean-venv:
	deactivate
	rm -rf venv

clean-all: clean-venv
	rm -rf workspaces

copy-templates:	
	mkdir -p ./static
	cp -R ./config_templates ./static/config_templates
	cp ./config_templates/whale_1.0.jinja ./static/whale_1.0.jinja

run-dev: copy-templates
	pip install -e .
	LOG_LEVEL=DEBUG \
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=5ec0e3db9d2f36746cd9f77048d6792c0abe743d4d93d92e7b83aa38147569bd \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
	APP_DISABLE_AUTH=true \
	DS_DEPLOYMENT=false \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - whale_entrypoint:app --timeout 240


run-dev-ds: copy-templates
	pip install -e .
	LOG_LEVEL=DEBUG \
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=5ec0e3db9d2f36746cd9f77048d6792c0abe743d4d93d92e7b83aa38147569bd \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
	APP_DISABLE_AUTH=True \
	DS_DEPLOYMENT=True \
	DOC_API_HOST=http://data-studio-api-server-kubeflow.apps-crc.testing \
	DOC_API_NAMESPACE=demo \
	DOC_API_PRODUCT_NAME=whl \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - whale_entrypoint:app --timeout 240

