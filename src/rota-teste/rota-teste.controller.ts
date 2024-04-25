import {
  Body,
  Controller,
  // Delete,
  // Get,
  // Param,
  // Patch,
  Post,
} from '@nestjs/common'
import { RotaTesteService } from './rota-teste.service'

@Controller('rota-teste')
export class RotaTesteController {
  constructor(private readonly rotaTesteService: RotaTesteService) {}

  @Post()
  create(@Body() createRota: unknown) {
    return this.rotaTesteService.create(createRota)
  }

  // @Get()
  // findAll() {
  //   return this.rotaTesteService.findAll()
  // }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.rotaTesteService.findOne(+id)
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateRota) {
  //   return this.rotaTesteService.update(+id, updateRota)
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.rotaTesteService.remove(+id)
  // }
}
