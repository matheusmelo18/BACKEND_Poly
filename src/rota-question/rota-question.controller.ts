import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RotaQuestionService } from './rota-question.service';
import { CreateRotaQuestionDto } from './dto/create-rota-question.dto';
import { UpdateRotaQuestionDto } from './dto/update-rota-question.dto';

@Controller('rota-question')
export class RotaQuestionController {
  constructor(private readonly rotaQuestionService: RotaQuestionService) {}

  @Post()
  create(@Body() createRotaQuestionDto: CreateRotaQuestionDto) {
    return this.rotaQuestionService.create(createRotaQuestionDto);
  }

  @Get()
  findAll() {
    return this.rotaQuestionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rotaQuestionService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRotaQuestionDto: UpdateRotaQuestionDto) {
    return this.rotaQuestionService.update(+id, updateRotaQuestionDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rotaQuestionService.remove(+id);
  }
}
