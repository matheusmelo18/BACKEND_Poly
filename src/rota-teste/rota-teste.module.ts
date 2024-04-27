import { Module } from '@nestjs/common';
import { RotaTesteService } from './rota-teste.service';
import { RotaTesteController } from './rota-teste.controller';

@Module({
  controllers: [RotaTesteController],
  providers: [RotaTesteService],
})
export class RotaTesteModule {}
