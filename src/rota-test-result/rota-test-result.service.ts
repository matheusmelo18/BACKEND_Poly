import { Injectable } from '@nestjs/common';
import { CreateRotaTestResultDto } from './dto/create-rota-test-result.dto';
import { UpdateRotaTestResultDto } from './dto/update-rota-test-result.dto';

@Injectable()
export class RotaTestResultService {
  create(createRotaTestResultDto: CreateRotaTestResultDto) {
    return 'This action adds a new rotaTestResult';
  }

  findAll() {
    return `This action returns all rotaTestResult`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rotaTestResult`;
  }

  update(id: number, updateRotaTestResultDto: UpdateRotaTestResultDto) {
    return `This action updates a #${id} rotaTestResult`;
  }

  remove(id: number) {
    return `This action removes a #${id} rotaTestResult`;
  }
}
