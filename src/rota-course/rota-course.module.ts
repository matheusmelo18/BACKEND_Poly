import { Module } from '@nestjs/common';
import { RotaCourseService } from './rota-course.service';
import { RotaCourseController } from './rota-course.controller';

@Module({
  controllers: [RotaCourseController],
  providers: [RotaCourseService],
})
export class RotaCourseModule {}
