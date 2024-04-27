import { PrismaModule } from '@/persistence/prisma/prisma.module'
import { Module } from '@nestjs/common'
import { IntelligenceTypesController } from './intelligence-types.controller'
import { IntelligenceTypesService } from './intelligence-types.service'

@Module({
  controllers: [IntelligenceTypesController],
  providers: [IntelligenceTypesService],
  imports: [PrismaModule],
})
export class IntelligenceTypesModule {}
