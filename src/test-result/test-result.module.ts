import { PrismaModule } from '@/persistence/prisma/prisma.module'
import { Module } from '@nestjs/common'
import { TestResultController } from './test-result.controller'
import { TestResultService } from './test-result.service'

@Module({
  controllers: [TestResultController],
  providers: [TestResultService],
  imports: [PrismaModule],
})
export class TestResultModule {}
