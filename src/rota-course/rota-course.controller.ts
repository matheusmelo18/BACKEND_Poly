import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RotaCourseService } from './rota-course.service';
import { CreateRotaCourseDto } from './dto/create-rota-course.dto';
import { UpdateRotaCourseDto } from './dto/update-rota-course.dto';

@Controller('rota-course')
export class RotaCourseController {
  constructor(private readonly rotaCourseService: RotaCourseService) {}

  @Post()
  create(@Body() createRotaCourseDto: CreateRotaCourseDto) {
    return this.rotaCourseService.create(createRotaCourseDto);
  }

  @Get()
  findAll() {
    return this.rotaCourseService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rotaCourseService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRotaCourseDto: UpdateRotaCourseDto) {
    return this.rotaCourseService.update(+id, updateRotaCourseDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rotaCourseService.remove(+id);
  }
}
