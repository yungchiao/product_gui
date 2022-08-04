# ============================================
# Make the container images of all products. #
# ============================================

# create a tag from git revision.
TAG ?= $(shell git log -n 1 --pretty=format:"%h" ./)

# just a simple demo application
IMG_ID_DEMO ?= asia.gcr.io/dataecolab-lab/product-gui-demo

IMG_ID_GUI_PLAYGROUND ?= asia.gcr.io/dataecolab-lab/product-gui-playground

# Tumblebug
IMG_ID_TUMBLEBUG ?= asia.gcr.io/dataecolab-lab/product-gui-tumblebug

# Mole
IMG_ID_MOLE ?= asia.gcr.io/dataecolab-lab/product-gui-mole

# Beaver
IMG_ID_BEAVER ?= asia.gcr.io/dataecolab-lab/product-gui-beaver


# run all build targets
all: docker-build-gui-playground
# Exmple: run docker locally: `docker run --publish 8080:5000 ${IMG_ID}`

docker-build-demo:
# TODO: add docker ignore
	docker build . -f ci/Dockerfile-testonly -t ${IMG_ID_DEMO}:${TAG}

docker-build-gui-playground:
	docker build . -f ci/Dockerfile-ui-playground -t ${IMG_ID_GUI_PLAYGROUND}:${TAG}

docker-build-gui-tumblebug:
	docker build . -f ci/Dockerfile-ui-tumblebug -t ${IMG_ID_TUMBLEBUG}:${TAG}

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


# Call gcloud CLI to deploy the image you just made.
# This will bring up the step-by-step operations to deploy
# For service name, chose `product-gui-demo`
# For region to deploy, chose `[1] asia-east1`, because we love Taiwan. ❤❤❤❤
docker-deploy-demo:
	gcloud run deploy product-gui-demo --image=${IMG_ID_DEMO}:${TAG}

docker-deploy-gui-playground:
	gcloud run deploy product-gui-playground --image=${IMG_ID_GUI_PLAYGROUND}:${TAG}

docker-deploy-gui-tumblebug:
	gcloud run deploy product-gui-tumblebug --image=${IMG_ID_TUMBLEBUG}:${TAG}