import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './api/auth/auth.module'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { AdmRoleRoute } from './controllers/adm-role-route.controller'
import { AuthController } from './controllers/auth.controller'
import { TokenRoute } from './controllers/token-route.controller'
import { UserRoleRoute } from './controllers/user-role-route.controller'
import { envSchema } from './env'
import { AccountsModule } from './modules/accounts.module'
import { PrismaService } from './persistence/prisma/prisma.service'

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    AuthModule,
    AccountsModule,
  ],
  controllers: [
    AppController,
    AuthController,
    TokenRoute,
    UserRoleRoute,
    AdmRoleRoute,
  ],
  providers: [AppService, PrismaService],
})
export class AppModule {}
