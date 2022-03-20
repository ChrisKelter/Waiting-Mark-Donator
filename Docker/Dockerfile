### docker image with dotnet and nodejs to run unit tests in ci
### login: docker login docker.uibk.ac.at:443
### build and push:
 # docker buildx create --use --name wmdbuilder
 # docker buildx build --platform linux/amd64,linux/arm64 -t docker.uibk.ac.at:443/csav4726/wmd . --push

# microsoft dotnet as base image
FROM mcr.microsoft.com/dotnet/sdk:6.0

# install node npm and openssl
RUN apt-get update && apt-get install -y \
    nodejs  \
    npm  \
    openssl  \
 && rm -rf /var/lib/apt/lists/*
 
# update npm to version 8
RUN npm i -g npm@next-8   

#install chrome for karma tests
RUN wget https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb && dpkg -i ./google-chrome-stable_current_amd64.deb

ENV DOTNET_USE_POLLING_FILE_WATCHER=true
