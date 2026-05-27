docker stop moltrouter
docker rm moltrouter
docker build -t moltrouter .
docker run -d --name moltrouter -p 20128:20128 --env-file .env -v moltrouter-data:/app/data moltrouter