import { Injectable } from '@nestjs/common';
import { CreateRotaQuestionDto } from './dto/create-rota-question.dto';
import { UpdateRotaQuestionDto } from './dto/update-rota-question.dto';

@Injectable()
export class RotaQuestionService {
  create(createRotaQuestionDto: CreateRotaQuestionDto) {
    return 'This action adds a new rotaQuestion';
  }

  findAll() {
    return `This action returns all rotaQuestion`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rotaQuestion`;
  }

  update(id: number, updateRotaQuestionDto: UpdateRotaQuestionDto) {
    return `This action updates a #${id} rotaQuestion`;
  }

  remove(id: number) {
    return `This action removes a #${id} rotaQuestion`;
  }
}
