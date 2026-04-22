FROM node:24-alpine3.22

WORKDIR /app

COPY package*.json ./

# Proceso de construcción de la imagen
RUN npm install

COPY . .

EXPOSE 3000

# Cuando ejecutas docker run
CMD ["node", "src/index.js"]