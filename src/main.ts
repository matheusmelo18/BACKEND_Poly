import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { Env } from './env'
import { AppModule } from './modules/app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Configure CORS properly
  app.enableCors({
    origin: '*', // Multiple origins for development
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders:
      'Content-Type, Authorization, Accept, Origin, X-Requested-With, Access-Control-Request-Method, Access-Control-Request-Headers',
    exposedHeaders: 'Content-Range,X-Content-Range',
    credentials: true,
    preflightContinue: false,
    optionsSuccessStatus: 204,
  })

  // Restore configService to read environment variables
  const configService: ConfigService<Env, true> = app.get(ConfigService)
  const port = configService.get('PORT', { infer: true }) || 3000

  console.log(`Application starting on port ${port}`)

  // Bind to all network interfaces with 0.0.0.0 to ensure container accessibility
  await app.listen(port, '0.0.0.0')
}

bootstrap()
