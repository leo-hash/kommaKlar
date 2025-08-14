# Base stage
FROM node:lts-alpine AS builder
WORKDIR /app
COPY package*.json ./

# Read url argument for flexible url definition
ARG API_URL
ENV VUE_APP_API_URL=$API_URL

# Install all dependencies
RUN npm install

# Copy source code
COPY . .
RUN VUE_APP_API_URL=$API_URL npm run build

# Production stage
# 2. Produktions-Phase: NGINX als Webserver
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html

# argument for dynamic nginx.conf file
# standard nginx.conf, for skaffold nginx.conf.k8s
ARG NGINX_CONF=nginx.conf
COPY ${NGINX_CONF} /etc/nginx/conf.d/default.conf

COPY ./ssl/nginx.crt /etc/nginx/ssl/nginx.crt
COPY ./ssl/nginx.key /etc/nginx/ssl/nginx.key

# Exponiere Port 80 (HTTPS macht dann Traefik)
EXPOSE 443 80
CMD ["nginx", "-g", "daemon off;"]
