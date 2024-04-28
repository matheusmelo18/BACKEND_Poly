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
import { CoursesModule } from './courses/courses.module'
import { envSchema } from './env'
import { IntelligenceTypesModule } from './intelligence-types/intelligence-types.module'
import { PrismaService } from './persistence/prisma/prisma.service'
import { QuestionsModule } from './questions/questions.module'
import { TestResultsModule } from './test-results/test-results.module'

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
    IntelligenceTypesModule,
    QuestionsModule,
    CoursesModule,
    TestResultsModule,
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
