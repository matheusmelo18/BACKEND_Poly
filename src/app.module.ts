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
import { RotaCourseModule } from './rota-course/rota-course.module'
import { RotaIntelligenceTypeModule } from './rota-intelligence-type/rota-intelligence-type.module'
import { RotaQuestionModule } from './rota-question/rota-question.module'
import { RotaTestResultModule } from './rota-test-result/rota-test-result.module'
import { RotaTesteModule } from './rota-teste/rota-teste.module'
import { TestResultModule } from './test-result/test-result.module'
import { VocationaltestModule } from './vocational-test/vocational-test.module'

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
    RotaTesteModule,
    RotaQuestionModule,
    RotaTestResultModule,
    RotaIntelligenceTypeModule,
    RotaCourseModule,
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
