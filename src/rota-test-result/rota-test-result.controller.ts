import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RotaTestResultService } from './rota-test-result.service';
import { CreateRotaTestResultDto } from './dto/create-rota-test-result.dto';
import { UpdateRotaTestResultDto } from './dto/update-rota-test-result.dto';

@Controller('rota-test-result')
export class RotaTestResultController {
  constructor(private readonly rotaTestResultService: RotaTestResultService) {}

  @Post()
  create(@Body() createRotaTestResultDto: CreateRotaTestResultDto) {
    return this.rotaTestResultService.create(createRotaTestResultDto);
  }

  @Get()
  findAll() {
    return this.rotaTestResultService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rotaTestResultService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRotaTestResultDto: UpdateRotaTestResultDto) {
    return this.rotaTestResultService.update(+id, updateRotaTestResultDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rotaTestResultService.remove(+id);
  }
}
