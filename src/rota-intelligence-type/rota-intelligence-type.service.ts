import { Injectable } from '@nestjs/common';
import { CreateRotaIntelligenceTypeDto } from './dto/create-rota-intelligence-type.dto';
import { UpdateRotaIntelligenceTypeDto } from './dto/update-rota-intelligence-type.dto';

@Injectable()
export class RotaIntelligenceTypeService {
  create(createRotaIntelligenceTypeDto: CreateRotaIntelligenceTypeDto) {
    return 'This action adds a new rotaIntelligenceType';
  }

  findAll() {
    return `This action returns all rotaIntelligenceType`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rotaIntelligenceType`;
  }

  update(id: number, updateRotaIntelligenceTypeDto: UpdateRotaIntelligenceTypeDto) {
    return `This action updates a #${id} rotaIntelligenceType`;
  }

  remove(id: number) {
    return `This action removes a #${id} rotaIntelligenceType`;
  }
}
