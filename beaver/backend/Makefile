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

run-dev:
	pip install -e .
	LOG_LEVEL=DEBUG \
	DEPLOYMENT_MODE=standalone \
	DEPLOYMENT_TARGET=development \
	APP_SECRET_KEY=4ec5993381b652e1443414d98bcfa3f8b6bca7414fc73ea46455c743b214a906 \
    APP_PREFIX=/ \
    APP_SECURE_COOKIES=False \
	APP_DISABLE_AUTH=true \
	GIT_CONFIG_FILE= \
	DS_DEPLOYMENT=false \
	K8S_ENALBED=false \
	K8S_DOMAIN_NAME=csc.ivan-beaver-test.cfhlab.studio \
	K8S_NAMESPACE=yoda \
	K8S_REFERENCE_IMAGE_STREAM=404906229455.dkr.ecr.ap-northeast-1.amazonaws.com/beaver/ \
	K8S_IMAGE_PULL_SECRETS=lab-ecr,beaver-dockercfg-m7zpj \
	FAKE_SLEEP_TIME=1 \
    python3 -m gunicorn -w 1 --bind 0.0.0.0:4400 --access-logfile - beaver_entrypoint:app --timeout 240

