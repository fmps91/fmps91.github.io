# command
# delete container and image cv:
# docker rm -f cv && docker rmi cv:2.0.0.1.0
# docker build -t cv:2.0.0.1.0 .
# docker run --name cv -p 4001:80 cv:2.0.0.1.0

# Stage 1: Build
FROM node:26-alpine3.23 AS builder
WORKDIR /app
# Copiar archivos de configuración
COPY cv/package*json ./

# Copiar código fuente
COPY cv/public/ ./public/

# Copiar código fuente
COPY cv/src/ ./src/

# Copiar código fuente
COPY cv/index.html ./index.html

# Copiar código fuente
COPY cv/scriptLines.js ./scriptLines.js

# Copiar código fuente
COPY cv/vite.config.js ./vite.config.js

# Instalar dependencias
RUN npm ci

# Compilar
RUN npm run build:docker


# Stage 2: Runtime con nginx
FROM nginx:1.31.7-alpine AS runtime

# Copiar archivos compilados al directorio de nginx
COPY --from=builder /app/page /usr/share/nginx/html

# Copiar configuración personalizada de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exponer puerto 80
EXPOSE 80

# Iniciar nginx
CMD ["nginx", "-g", "daemon off;"]



