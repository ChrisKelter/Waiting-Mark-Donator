### docker image with dotnet and nodejs to run unit tests in ci
### login: docker login docker.uibk.ac.at:443
### build and push:
# docker buildx use default
# docker buildx build --platform linux/amd64 -t docker.uibk.ac.at:443/csav4726/wmd --push .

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

# install chrome for karma tests
RUN apt-get update && apt-get install -y fonts-liberation
RUN wget -q -O - https://dl.google.com/linux/linux_signing_key.pub | apt-key add -
RUN sh -c 'echo "deb [arch=amd64] http://dl.google.com/linux/chrome/deb/ stable main" >> /etc/apt/sources.list.d/google.list'
RUN apt update && apt install -y google-chrome-stable

 # install ssh and rsync for deployment
 RUN apt-get update && apt-get install -y rsync ssh && rm -rf /var/lib/apt/lists/*
 
ENV DOTNET_USE_POLLING_FILE_WATCHER=true
