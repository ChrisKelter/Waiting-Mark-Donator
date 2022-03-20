### docker image with dotnet and nodejs to run unit tests in ci
### build: docker build -t docker.uibk.ac.at:443/csav4726/zaa .
### push : docker push docker.uibk.ac.at:443/csav4726/zaa

# microsoft dotnet as base image
FROM mcr.microsoft.com/dotnet/sdk:6.0

# install node and openssl
RUN apt-get update && apt-get install nodejs openssl -y

ENV DOTNET_USE_POLLING_FILE_WATCHER=true
