import { Injectable } from '@nestjs/common';
import { CreateRotaCourseDto } from './dto/create-rota-course.dto';
import { UpdateRotaCourseDto } from './dto/update-rota-course.dto';

@Injectable()
export class RotaCourseService {
  create(createRotaCourseDto: CreateRotaCourseDto) {
    return 'This action adds a new rotaCourse';
  }

  findAll() {
    return `This action returns all rotaCourse`;
  }

  findOne(id: number) {
    return `This action returns a #${id} rotaCourse`;
  }

  update(id: number, updateRotaCourseDto: UpdateRotaCourseDto) {
    return `This action updates a #${id} rotaCourse`;
  }

  remove(id: number) {
    return `This action removes a #${id} rotaCourse`;
  }
}
