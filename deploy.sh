#!/bin/bash
set -xe

git pull --ff-only

dotnet publish Waiting\ Mark\ Donator/Waiting\ Mark\ Donator.sln -c Release -o release-next/

sudo systemctl stop wmd.service
rm -rf release-old
[ ! -d release ] ||  mv release release-old
mv release-next release

sudo systemctl start wmd.service

