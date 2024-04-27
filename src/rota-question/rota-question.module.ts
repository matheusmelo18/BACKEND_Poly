import { Module } from '@nestjs/common';
import { RotaQuestionService } from './rota-question.service';
import { RotaQuestionController } from './rota-question.controller';

@Module({
  controllers: [RotaQuestionController],
  providers: [RotaQuestionService],
})
export class RotaQuestionModule {}
