import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RotaIntelligenceTypeService } from './rota-intelligence-type.service';
import { CreateRotaIntelligenceTypeDto } from './dto/create-rota-intelligence-type.dto';
import { UpdateRotaIntelligenceTypeDto } from './dto/update-rota-intelligence-type.dto';

@Controller('rota-intelligence-type')
export class RotaIntelligenceTypeController {
  constructor(private readonly rotaIntelligenceTypeService: RotaIntelligenceTypeService) {}

  @Post()
  create(@Body() createRotaIntelligenceTypeDto: CreateRotaIntelligenceTypeDto) {
    return this.rotaIntelligenceTypeService.create(createRotaIntelligenceTypeDto);
  }

  @Get()
  findAll() {
    return this.rotaIntelligenceTypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rotaIntelligenceTypeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRotaIntelligenceTypeDto: UpdateRotaIntelligenceTypeDto) {
    return this.rotaIntelligenceTypeService.update(+id, updateRotaIntelligenceTypeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rotaIntelligenceTypeService.remove(+id);
  }
}
