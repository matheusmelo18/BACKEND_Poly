import { Body, Controller, Post } from '@nestjs/common'
import { VocationalTestService } from './vocational-test.service'
import { CreateTestDto, CreateTestDtoSchema } from './dto/create-vocational-test.dto'

@Controller('/vocational-test')
export class VocationalTestController {
  constructor(private vocationaltestService: VocationalTestService) {}

  @Post()
  async handle(@Body() createTestDto: CreateTestDtoSchema) {
    return this.vocationaltestService.create(createTestDto)
  }
}
