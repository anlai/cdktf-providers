#!/bin/bash

PRJ_PATH=../cdktf-providers
PKG_NAME=microsoft-fabric
PKG_PATH=$PRJ_PATH/$PKG_NAME

# create the package root folder
mkdir $PKG_PATH -p

# create the project structure
mkdir $PKG_PATH/packages
cp -R ./.gen/providers/fabric $PKG_PATH/packages/fabric-provider