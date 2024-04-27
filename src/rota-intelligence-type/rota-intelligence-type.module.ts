import { Module } from '@nestjs/common';
import { RotaIntelligenceTypeService } from './rota-intelligence-type.service';
import { RotaIntelligenceTypeController } from './rota-intelligence-type.controller';

@Module({
  controllers: [RotaIntelligenceTypeController],
  providers: [RotaIntelligenceTypeService],
})
export class RotaIntelligenceTypeModule {}
