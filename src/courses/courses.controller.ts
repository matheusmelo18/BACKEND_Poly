import { Body, Controller, Post } from '@nestjs/common'
import { CoursesService } from './courses.service'
import { CreateCourseDtoSchema } from './dto/create-course.dto'

@Controller('/courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  async handle(@Body() createCourseDto: CreateCourseDtoSchema) {
    return this.coursesService.create(createCourseDto)
  }
}
