FROM node:lts

# Instala dependências necessárias
RUN apt-get update && apt-get install -y postgresql-client netcat-openbsd

WORKDIR /app

# 1. Copiar e instalar dependências primeiro para melhor cache
COPY package*.json ./
RUN npm install

# 2. Copiar o restante dos arquivos
COPY . .

# 3. Gerar o client do Prisma ANTES do build
RUN npx prisma generate


# 4. Configurar entrypoint
COPY entrypoint.sh /usr/local/bin/
RUN chmod +x /usr/local/bin/entrypoint.sh && \
    sed -i 's/\r$//' /usr/local/bin/entrypoint.sh

# 5. Build da aplicação
RUN npm run build

EXPOSE 3000

# Entrypoint modificado para executar migrações
ENTRYPOINT ["/bin/bash", "/usr/local/bin/entrypoint.sh"]
CMD ["npm", "run", "start:prod"]