# ============================================
# Make the container images of all products. #
# ============================================

# create a tag from git revision.
TAG ?= $(shell git log -n 1 --pretty=format:"%h" ./)

# For now the GCP repo(asia.gcr.io/dataecolab-lab) has been shutdown, i've moved the image repo to AWS.
# Now on AWS, the image repo is created by owner. The product maintainer can change this AWS_OWNER_NAME anytime.
# This image repository is hosted on AWS ECR. Visit: https://ap-northeast-1.console.aws.amazon.com/ecr/repositories?region=ap-northeast-1 for more info.
# Before pushing the image, the user MUST login via AWS CLI with the same credentials as well the owners, or have valid IAM permission.
AWS_OWNER_NAME ?= 404906229455.dkr.ecr.ap-northeast-1.amazonaws.com
# AWS_OWNER_NAME ?= docker.io/rshiue

# just a simple demo application
# IMG_ID_DEMO ?= ${AWS_OWNER_NAME}/product-gui-demo

IMG_ID_GUI_PLAYGROUND ?= ${AWS_OWNER_NAME}/product-gui-playground

# Tumblebug
IMG_ID_TUMBLEBUG ?= ${AWS_OWNER_NAME}/product-gui-tumblebug

# Mole
IMG_ID_MOLE ?= ${AWS_OWNER_NAME}/product-gui-mole

# Beaver
IMG_ID_BEAVER ?= ${AWS_OWNER_NAME}/product-gui-beaver
# Whale
IMG_ID_WHALE ?= ${AWS_OWNER_NAME}/product-gui-whale
# AutoMLab
IMG_ID_AUTOMLAB ?= ${AWS_OWNER_NAME}/product-gui-automlab


# run all build targets
all: docker-build-gui-tumblebug aws-ecr-auth docker-push-gui-tumblebug
# Exmple: run docker locally: `docker run --publish 8080:5000 ${IMG_ID}`

aws-ecr-auth:
	aws ecr get-login-password --region ap-northeast-1 | docker login --username AWS --password-stdin ${AWS_OWNER_NAME}

docker-build-demo:
# TODO: add docker ignore
	docker build . -f ci/Dockerfile-testonly -t ${IMG_ID_DEMO}:${TAG}

docker-build-gui-playground:
	docker build . -f ci/Dockerfile-ui-playground -t ${IMG_ID_GUI_PLAYGROUND}:${TAG}

docker-build-gui-tumblebug-standalone:
	docker build . -f ci/Dockerfile-ui-tumblebug-standalone -t ${IMG_ID_TUMBLEBUG}:${TAG} --build-arg VITE_VERSION_STRING=${TAG}

docker-build-gui-tumblebug-ds:
	docker build . -f ci/Dockerfile-ui-tumblebug -t ${IMG_ID_TUMBLEBUG}:${TAG} --build-arg VITE_VERSION_STRING=${TAG} --build-arg VITE_ENABLE_AUTH=true

docker-build-gui-mole-standalone:
	docker build . -f ci/Dockerfile-ui-mole-standalone -t ${IMG_ID_MOLE}:${TAG} --build-arg VITE_VERSION_STRING=${TAG}

docker-build-gui-mole-ds:
	docker build . -f ci/Dockerfile-ui-mole -t ${IMG_ID_MOLE}:${TAG} --build-arg VITE_VERSION_STRING=${TAG} --build-arg VITE_ENABLE_AUTH=true

docker-build-gui-beaver:
	docker build . -f ci/Dockerfile-ui-beaver -t ${IMG_ID_BEAVER}:${TAG} --build-arg VITE_VERSION_STRING=${TAG}

docker-build-gui-whale-ds:
	docker build . -f ci/Dockerfile-ui-whale -t ${IMG_ID_WHALE}:${TAG} --build-arg VITE_VERSION_STRING=${TAG} --build-arg VITE_ENABLE_AUTH=true

docker-build-gui-whale-standalone:
# ignore the base url
	docker build . -f ci/Dockerfile-ui-whale-standalone -t ${IMG_ID_WHALE}:${TAG} --build-arg VITE_VERSION_STRING=${TAG} --build-arg VITE_API_BASE_URL=/

docker-build-gui-automlab-standalone:
	docker build . -f ci/Dockerfile-ui-automlab-standalone -t ${IMG_ID_AUTOMLAB}:${TAG} --build-arg VITE_VERSION_STRING=${TAG}

docker-build-gui-automlab-ds:
	docker build . -f ci/Dockerfile-ui-automlab -t ${IMG_ID_AUTOMLAB}:${TAG} --build-arg VITE_VERSION_STRING=${TAG} --build-arg VITE_ENABLE_AUTH=true



docker-run-gui-tumblebug:
	docker run -p 8080:8080 ${IMG_ID_TUMBLEBUG}:${TAG}

# Prerequistes - push images
# ============================================
# 1. gcloud auth login
# 2. By default, we push/pull images to asia.gcr.io
# 2. run the commands below
# 

docker-push-demo:
	docker push ${IMG_ID_DEMO}:${TAG}

docker-push-gui-playground:
	docker push ${IMG_ID_GUI_PLAYGROUND}:${TAG}

docker-push-gui-tumblebug:
	docker push ${IMG_ID_TUMBLEBUG}:${TAG}

docker-push-gui-automlab:
	docker push ${IMG_ID_AUTOMLAB}:${TAG}

docker-push-gui-mole:
	docker push ${IMG_ID_MOLE}:${TAG}

docker-push-gui-beaver:
	docker push ${IMG_ID_BEAVER}:${TAG}

docker-push-gui-whale:
	docker push ${IMG_ID_WHALE}:${TAG}

# ============  Deploy and run on AWS with App Runner  ============ 
# Visit AWS AppRunner doc: https://docs.aws.amazon.com/apprunner/latest/dg/manage-deploy.html for more info

# Enter App Runner console.
# Use manual deployment. 
# Create a new service and choose image in ECR.
# PLEASE NOTE THAT THIS APPLICATION IS STATELESS.
# Hit 'create service' 
# Wait for the completion. 
# Visit GUI website via URL. e.g. https://jgew4iqhjb.us-west-2.awsapprunner.com
# Done.




# ============ GCP IS DISALBED ============ # 

# Call gcloud CLI to deploy the image you just made.
# This will bring up the step-by-step operations to deploy
# For service name, chose `product-gui-demo`
# For region to deploy, chose `[1] asia-east1`, because we love Taiwan. ❤❤❤❤

# docker-deploy-demo:
# 	gcloud run deploy product-gui-demo --image=${IMG_ID_DEMO}:${TAG}

# docker-deploy-gui-playground:
# 	gcloud run deploy product-gui-playground --image=${IMG_ID_GUI_PLAYGROUND}:${TAG}

# docker-deploy-gui-tumblebug:
# 	gcloud run deploy product-gui-tumblebug --image=${IMG_ID_TUMBLEBUG}:${TAG}


# ============  For Data Studio test  ============ 

rollback-to-official-dashboard-image:
	k set image deployment/centraldashboard centraldashboard=docker.io/kubeflownotebookswg/centraldashboard:v1.6.1

rollout-custom-dashboard-image:
	k set image deployment/centraldashboard centraldashboard=${IMAGE_URL}:${TAG}


# ============  Update image version on Data Studio  ============ 

deploy-automlab:
	kubectl set image deployment/aml-ui aml-ui-pod=docker.io/rshiue/product-gui-automlab:${TAG}

deploy-tumblebug:
	kubectl set image deployment/tb-ui tb-ui-pod=docker.io/rshiue/product-gui-tumblebug:${TAG}

deploy-whale:
	kubectl set image deployment/whl-ui whl-ui-pod=docker.io/rshiue/product-gui-whale:${TAG}

deploy-mole:
	kubectl set image deployment/mole-ui mole-ui-pod=docker.io/rshiue/product-gui-mole:${TAG}

# ============  One Click Build and Deploy  ============ 

all-automlab: docker-build-gui-automlab-ds docker-push-gui-automlab deploy-automlab
all-tumblebug: docker-build-gui-tumblebug-ds docker-push-gui-tumblebug deploy-tumblebug
all-mole: docker-build-gui-mole-ds docker-push-gui-mole deploy-mole
all-whale: docker-build-gui-whale-ds docker-push-gui-whale deploy-whale
