import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './api/auth/auth.module'
import { AuthController } from './api/controllers/auth.controller'
import { CreateAccountController } from './api/controllers/create-account.controller'
import { TempRoute } from './api/controllers/temp-route.controller'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { envSchema } from './env'
import { PrismaService } from './persistence/prisma/prisma.service'

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    AuthModule,
  ],
  controllers: [
    AppController,
    CreateAccountController,
    AuthController,
    TempRoute,
  ],
  providers: [AppService, PrismaService],
})
export class AppModule {}
