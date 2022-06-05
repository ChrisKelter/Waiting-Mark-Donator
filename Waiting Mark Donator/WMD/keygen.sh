#!/bin/sh

set -ex

keydir=${1:-"keys"} 
mkdir -p "$keydir"
cd "$keydir"
echo "*">.gitignore
openssl genrsa -out private.pem 4096
openssl rsa -in private.pem -outform PEM -pubout -out public.pem
