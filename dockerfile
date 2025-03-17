FROM node:lts

RUN apt-get update && apt-get install -y postgresql-client netcat-openbsd

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

COPY entrypoint.sh /usr/local/bin/

RUN chmod +x /usr/local/bin/entrypoint.sh && \
    sed -i 's/\r$//' /usr/local/bin/entrypoint.sh

RUN npm run build

EXPOSE 3000

# Use shell form para o ENTRYPOINT
ENTRYPOINT ["/bin/bash", "/usr/local/bin/entrypoint.sh"]
CMD ["npm", "run", "start:prod"]