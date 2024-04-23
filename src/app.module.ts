import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AccountsModule } from './accounts/accounts.module'
import { AuthModule } from './api/auth/auth.module'
import { AdmRoleRoute } from './api/controllers/adm-role-route.controller'
import { AuthController } from './api/controllers/auth.controller'
import { TokenRoute } from './api/controllers/token-route.controller'
import { UserRoleRoute } from './api/controllers/user-role-route.controller'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { envSchema } from './env'
import { PrismaService } from './persistence/prisma/prisma.service'
import { VocationaltestModule } from './vocational-test/vocational-test.module'
import { TestResultModule } from './test-result/test-result.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    AuthModule,
    AccountsModule,
    VocationaltestModule,
    TestResultModule,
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
