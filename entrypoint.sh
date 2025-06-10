#!/bin/bash

echo "=== ENTRYPOINT INÍCIO (EC2) ==="
echo "Verificando variáveis de ambiente para conexão com banco de dados:"
echo "DB_HOST: ${DB_HOST}"
echo "DB_PORT: ${DB_PORT}"
echo "DATABASE_URL: ${DATABASE_URL}"

# Verificar e remover arquivos .env da imagem se existirem para evitar conflitos
# O Docker Compose agora fornece todas as variáveis de ambiente necessárias
if [ "$IGNORE_ENV_FILES" = "true" ]; then
  echo "IGNORE_ENV_FILES=true: Verificando e removendo arquivos .env..."
  
  if [ -f "/.env" ]; then
    echo "Encontrado /.env - removendo"
    rm -f /.env
  fi
  
  if [ -f "/app/.env" ]; then
    echo "Encontrado /app/.env - removendo"
    rm -f /app/.env
  fi
  
  if [ -f "/app/prisma/.env" ]; then
    echo "Encontrado /app/prisma/.env - removendo"
    rm -f /app/prisma/.env
  fi
  
  echo "Verificação de arquivos .env concluída"
fi

# Forçar explicitamente DATABASE_URL no processo do shell atual
export DATABASE_URL="${DATABASE_URL}"
echo "DATABASE_URL exportada: ${DATABASE_URL}"

# Verificar conectividade com o banco de dados (usando variáveis do Docker Compose)
echo "Aguardando conexão com o banco de dados em ${DB_HOST}:${DB_PORT}..."
timeout_seconds=60
interval_seconds=5
elapsed_seconds=0

until nc -z -v -w 5 "${DB_HOST}" "${DB_PORT}" 2>/dev/null; do
  if [ "${elapsed_seconds}" -ge "${timeout_seconds}" ]; then
    echo "ERRO: Tempo limite excedido aguardando banco de dados em ${DB_HOST}:${DB_PORT} após ${timeout_seconds} segundos"
    echo "Verifique se o container PostgreSQL está rodando e acessível na rede '${DB_HOST}:${DB_PORT}'"
    # Teste o postgresql diretamente
    echo "Testando conexão PostgreSQL com: pg_isready -h ${DB_HOST} -p ${DB_PORT} -U postgres"
    PGPASSWORD=postgres pg_isready -h "${DB_HOST}" -p "${DB_PORT}" -U postgres || echo "Falha na conexão PostgreSQL!"
    exit 1
  fi
  echo "Aguardando banco de dados em ${DB_HOST}:${DB_PORT}... ($((timeout_seconds - elapsed_seconds))s restantes)"
  sleep "${interval_seconds}"
  elapsed_seconds=$((elapsed_seconds + interval_seconds))
done

echo "Conexão com banco de dados estabelecida!"

echo "=== CONFIGURAÇÃO PRISMA ==="
echo "Gerando cliente Prisma..."
echo "DATABASE_URL para Prisma generate: ${DATABASE_URL}"
# Força DATABASE_URL para o comando do Prisma
DATABASE_URL="${DATABASE_URL}" npx prisma generate
if [ $? -ne 0 ]; then
  echo "ERRO: Falha em 'npx prisma generate'"
  exit 1
fi

echo "Executando migrações Prisma..."
echo "DATABASE_URL para Prisma migrate: ${DATABASE_URL}"
# Força DATABASE_URL para o comando do Prisma
DATABASE_URL="${DATABASE_URL}" npx prisma migrate deploy
if [ $? -ne 0 ]; then
  echo "ERRO: Falha em 'npx prisma migrate deploy'"
  echo "Versão do Prisma: $(npx prisma -v 2>/dev/null || echo 'não disponível')"
  echo "Por favor verifique a conectividade com o banco de dados e a configuração do Prisma"
  exit 1
fi

if [ "$RUN_SEED" = "true" ]; then
  echo "Executando seed do banco de dados..."
  echo "DATABASE_URL para Prisma DB seed: ${DATABASE_URL}"
  # Força DATABASE_URL para o comando do Prisma
  DATABASE_URL="${DATABASE_URL}" npx prisma db seed
  if [ $? -ne 0 ]; then
    echo "AVISO: Falha em 'npx prisma db seed', mas continuando a inicialização"
  fi
fi

echo "=== INICIANDO APLICAÇÃO NESTJS ==="
echo "Comando a executar: $@"
echo "DATABASE_URL para aplicação: ${DATABASE_URL}"
echo "=== ENTRYPOINT COMPLETO ==="

# Execute o comando fornecido (npm run start:prod)
exec "$@"
