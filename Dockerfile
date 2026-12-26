FROM node:22-alpine

WORKDIR /app

COPY package.json index.mjs README.md LICENSE ./

ENTRYPOINT ["node", "index.mjs"]
