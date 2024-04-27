import { Module } from '@nestjs/common';
import { RotaTestResultService } from './rota-test-result.service';
import { RotaTestResultController } from './rota-test-result.controller';

@Module({
  controllers: [RotaTestResultController],
  providers: [RotaTestResultService],
})
export class RotaTestResultModule {}
