import { Body, Controller, Post } from '@nestjs/common'
import { CreateIntelligenceTypeDtoSchema } from './dto/create-intelligence-type.dto'
import { IntelligenceTypesService } from './intelligence-types.service'

@Controller('/intelligence-types')
export class IntelligenceTypesController {
  constructor(
    private readonly intelligenceTypesService: IntelligenceTypesService,
  ) {}

  @Post()
  create(@Body() createIntelligenceTypeDto: CreateIntelligenceTypeDtoSchema) {
    return this.intelligenceTypesService.create(createIntelligenceTypeDto)
  }
}
