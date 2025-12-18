#!/bin/bash
echo "===== Deployment Started ====="

cd /home/ibyte/login-page-practice || exit

git pull origin main

docker compose down
docker compose up -d --build

echo "===== Deployment Finished ====="
