  #!/bin/sh

echo "Aguardando o banco de dados iniciar..."
until nc -z -v -w30 $DB_HOST $DB_PORT; do
  echo "Esperando o banco..."
  sleep 5
done

echo "Banco disponível! Aplicando migrations..."
npx prisma migrate deploy

echo "Gerando Prisma Client..."
npx prisma generate

echo "Iniciando aplicação NestJS..."
exec "$@"
