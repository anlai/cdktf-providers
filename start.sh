#!/bin/bash

CONTAINER_NAME=cdktf

function stop_container {
    local name=$1
    local delete=${2:-0}

    if docker ps -a | grep -q "$name"; then
        echo "Container '$name' exists."

        # Check if the container is running
        if docker inspect -f '{{.State.Running}}' "$name" 2>/dev/null | grep -q "true"; then
            echo "Container '$name' is running. Stopping..."

            # Stop the container
            docker stop "$name"
        else
            echo "Container '$name' is not running"
        fi

        # Delete the container
        if [ "$delete" -eq 1 ]; then
            echo "Deleting..."
            docker rm "$name"
        fi
    else
        echo "No matching container found"
    fi
}

stop_container $CONTAINER_NAME 1

docker compose --file "./docker-compose.yml" up --force-recreate -d --build