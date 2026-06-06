FROM node:18-alpine

WORKDIR /app

# Install server dependencies
COPY package.json ./
RUN npm install

# Install and build client
COPY client/package.json ./client/
RUN npm install --prefix client

COPY . .
RUN npm run build --prefix client

EXPOSE 8080

ENV PORT=8080
ENV NODE_ENV=production

CMD ["node", "server/index.js"]
