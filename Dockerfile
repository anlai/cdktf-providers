FROM node:22-bookworm-slim

RUN apt-get update && apt-get upgrade -y

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get install -y --no-install-recommends \
        ca-certificates \
        git \
        curl \
        openssh-client \
        python3 \
        python3-pip \
        python3-venv \
        make \
        g++ \
    && rm -rf /var/lib/apt/lists/*

RUN npm install -g typescript cdktf-cli

RUN node --version \
    && npm --version \
    && tsc --version \
    && cdktf --version

RUN git config --global init.defaultBranch main
RUN git config --global user.email "alan.n.lai@gmail.com"
RUN git config --global user.name "Alan Lai"

WORKDIR /git/cdktf