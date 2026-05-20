# kommaKlarBackend
Application server for my Website. Instructions for standalone deployment. 

## Deployment

### RUN MANUALLY
node server.js

### DOCKER DEVELOPMENT
BUILD:
```bash
docker build -t komma-klar-api --build-arg NODE_ENV=development .
```

RUN:
```bash
docker run -p 3000:3000 komma-klar-api
```


### RUN DOCKER PRODUCTION
BUILD:
```bash
docker build -t komma-klar-api --build-arg NODE_ENV=production .
```

RUN:
```bash
docker run -p 3000:3000 komma-klar-api
```


