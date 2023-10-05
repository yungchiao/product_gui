TAG ?= $(shell git log -n 1 --pretty=format:"%h")
AWS_OWNER_NAME ?= 404906229455.dkr.ecr.ap-northeast-1.amazonaws.com
AWS_SERVICE_ARN ?= arn:aws:apprunner:ap-northeast-1:404906229455:service/webProductPortal/eb6e9a1ba5e24f6b96c863fef64667e5
IMG_ID = web-product-portal

build-docs:
	@echo ""
	
preview:
	npm install
	node ./app.js

build:
	@echo ""
	@echo 🚚 building website content...
	npm install
	docker build . -f Dockerfile -t ${AWS_OWNER_NAME}/${IMG_ID}:${TAG}

aws-ecr-auth:
	@echo ""
	@echo 🚚 getting AWS ECR authentication...
	aws ecr get-login-password --region ap-northeast-1 | docker login --username AWS --password-stdin ${AWS_OWNER_NAME}

aws-deploy-image:
	@echo ""
	@echo 🚚 pushing image to AWS ECR...
	docker push ${AWS_OWNER_NAME}/${IMG_ID}:${TAG}

aws-deploy-apprunner:
	@echo ""
	@echo 🚚 updating the AppRunner service with the new image...
	aws apprunner update-service --no-cli-pager \
		--cli-input-json '{ "ServiceArn": "'${AWS_SERVICE_ARN}'", "SourceConfiguration": { "ImageRepository": { "ImageRepositoryType": "ECR", "ImageIdentifier": "'${AWS_OWNER_NAME}/${IMG_ID}:${TAG}'" } } }'

all: build-docs build aws-ecr-auth aws-deploy-image aws-deploy-apprunner
	@echo
	@echo 🆗 Done. Please call aws apprunner describe-service --service-arn ${AWS_SERVICE_ARN} to check the status of the deployment.
	@echo 
