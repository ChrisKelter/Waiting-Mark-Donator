### docker image with dotnet and nodejs to run unit tests in ci
### login: docker login docker.uibk.ac.at:443
### build and push:
 # docker buildx create --use
 # docker buildx build --platform linux/amd64,linux/arm64 -t docker.uibk.ac.at:443/csav4726/wmd . --push

# microsoft dotnet as base image
FROM mcr.microsoft.com/dotnet/sdk:6.0

# install node and openssl
RUN apt-get update && apt-get install nodejs openssl -y

ENV DOTNET_USE_POLLING_FILE_WATCHER=true
