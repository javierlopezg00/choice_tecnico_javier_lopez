FROM node:14-alpine
RUN apk add --no-cache wget


WORKDIR /app

COPY package*.json ./
RUN npm install --production
COPY . .

EXPOSE 3000
CMD ["node", "src/server.js"]
