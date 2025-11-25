# frontend/Dockerfile
FROM node:18

WORKDIR /app

# copy only package.json first for caching
COPY package*.json ./
RUN npm install

# copy source code
COPY src ./src
COPY public ./public

EXPOSE 5173

CMD ["npm", "run", "dev"]
