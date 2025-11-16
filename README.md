# Toolbox - Docker Setup

## Levantar los servicios

Iniciar proyectos con Docker:

```bash
docker-compose up -d
```

## Ver logs

```bash
docker-compose logs -f

docker-compose logs -f api

docker-compose logs -f frontend
```

## Detener los servicios

```bash
docker-compose down
```

## Rebuild después de cambios

```bash
docker-compose up -d --build
```

## URLs

- API Health Check: http://localhost:3000/health
- API: http://localhost:3000
- Frontend: http://localhost:3001


# API con Node.js 14 y Express

API RESTful | Node.js 14 y Express utilizando ES6+.

## Requisitos

- Node.js 14.x
- npm

## Instalación

```bash
cd api
npm install
```
## Ejecución

### Modo desarrollo
```bash
npm run dev
```

### Modo producción
```bash
npm start
```

La API disponible en `http://localhost:3000`

## Testing

Framework: Mocha + Chai

```bash
npm test
```

Tests incluidos:
- Services: getAllFiles(), downloadFile()
- API Endpoints: /health, /v1/files/data

## Endpoints

- `GET /health` - Health check
- `GET /v1/files/data` - transform data

# Frontend con Vanilla JavaScript y Bootstrap

Aplicación frontend desarrollada con JavaScript ES6+, Bootstrap 5 y Node.js 16.

## Requisitos

- Node.js 16.x
- npm

## Instalación

```bash
cd frontend
npm install
```

## Ejecución

### Modo desarrollo
```bash
npm start
```

El frontend se abrira en `http://localhost:3001`

## Funcionalidades
- Comunicación con API: Fetch API para llamadas HTTP
