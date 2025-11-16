FROM node:16-alpine AS builder

WORKDIR /app


COPY package*.json ./
RUN npm ci
COPY . .

ARG REACT_APP_API_URL=http://localhost:3000/v1
ENV REACT_APP_API_URL=$REACT_APP_API_URL

RUN npm run build

FROM nginx:alpine

# Copiar build al directorio de nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar configuración de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
