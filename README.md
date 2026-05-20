# KommaKlar

Website with Application-Server and MongoDB (MEAN-Stack)


## Installation 

For inital installation (sets .env variables and generates certs)

```bash
sh install.sh             
```

To regenerate self-signed certificates
```bash
sh generate_certs.sh             
```

## Deployment

### DOCKER COMPOSE

build new images:
```bash
docker compose build        
```

run:
```bash
docker compose up            
```

runs under: localhost:80


### Skaffold

start minikube
```bash
minikube start            
```

for access to minikube webinterface
```bash
minikube dashboard            
```

start running clusters in dev mode
```bash
skaffold dev           
```

get url/port of frontend
```bash
minikube service frontend            
```



## Dev Nodes
frontend hostname über ingress definiert unter http://dev.local

siehe k8s/dev.local.yaml und nginx.conf.k8s

echo "$(minikube ip) dev.local" | sudo tee -a /etc/hosts
