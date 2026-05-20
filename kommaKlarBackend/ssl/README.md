# Certificates


## Installation
manual Certificate creation:
```bash
openssl req -x509 -newkey rsa:4096 -keyout server.key -out server.crt -days 365 -nodes
```
with Common Name: localhost:3000

## with mkcert
```bash
mkcert localhost:3000
mv localhost.pem server.crt
mv localhost-key.pem server.key
```

if chrome don't accept self-signed certificate, manually import to chrome:
https://stackoverflow.com/questions/73931726/why-is-my-localhost-self-signed-ssl-certificate-suddenly-invalid-in-chrome

