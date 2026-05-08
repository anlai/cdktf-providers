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
        gnupg \
        dirmngr \
    && rm -rf /var/lib/apt/lists/*

RUN ln -sf /usr/bin/python3 /usr/local/bin/python

RUN install -m 0755 -d /etc/apt/keyrings \
    && curl -fsSL https://apt.releases.hashicorp.com/gpg | gpg --dearmor -o /etc/apt/keyrings/hashicorp.gpg \   
    && echo "deb [signed-by=/etc/apt/keyrings/hashicorp.gpg] https://apt.releases.hashicorp.com bookworm main" \
        > /etc/apt/sources.list.d/hashicorp.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends terraform \
    && rm -rf /var/lib/apt/lists/*

RUN npm install -g typescript cdktf-cli

RUN node --version \
    && npm --version \
    && tsc --version \
    && terraform --version \
    && cdktf --version

RUN git config --global init.defaultBranch main

WORKDIR /git/cdktf