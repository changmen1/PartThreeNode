# docker

docker-compose up -d --build
docker ps
docker exec -it express_prisma_api npx prisma generate
docker exec -it express_prisma_api npx prisma migrate dev --name init
docker exec -it express_prisma_api npx prisma db pull
docker logs express_prisma_api
docker-compose down
docker-compose up -d --build
