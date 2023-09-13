TAG ?= $(shell git log -n 1 --pretty=format:"%h" ./)

AWS_OWNER_NAME ?= 404906229455.dkr.ecr.ap-northeast-1.amazonaws.com

IMG_ID = web-product-portal

copy-docs:
	echo 'no'

build:
	docker build . -f Dockerfile -t ${AWS_OWNER_NAME}/${IMG_ID}:${TAG}

aws-ecr-auth:
	aws ecr get-login-password --region ap-northeast-1 | docker login --username AWS --password-stdin ${AWS_OWNER_NAME}

deploy:
	docker push ${AWS_OWNER_NAME}/${IMG_ID}:${TAG}