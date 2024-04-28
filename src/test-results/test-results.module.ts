import { PrismaModule } from '@/persistence/prisma/prisma.module'
import { Module } from '@nestjs/common'
import { TestResultsController } from './test-results.controller'
import { TestResultsService } from './test-results.service'

@Module({
  controllers: [TestResultsController],
  providers: [TestResultsService],
  imports: [PrismaModule],
})
export class TestResultsModule {}
