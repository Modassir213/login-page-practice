#!/bin/bash
echo "===== Deployment Started ====="

cd /home/ibyte/devops-setup/wordpress-docker || exit

git pull origin main

docker compose down
docker compose up -d --build

echo "===== Deployment Finished ====="
