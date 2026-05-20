# kommaklar

## Project setup
```bash
npm install
```

### Compiles and hot-reloads for development
```bash
npm run serve
```

### Compiles and minifies for production
```bash
npm run build
```

### Lints and fixes files
```bash
npm run lint
```

## Deployment

### Docker
```bash
 docker build -t frontend .
 docker run -p 8080:8080 frontend
```

WITH API_URL ARGUMENT:
```bash
docker build -t frontend --build-arg API_URL=http://localhost:3000 .
```

## configure
### change URL for API:
main.js -> hostname