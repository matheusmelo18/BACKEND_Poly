import { Body, Controller, Post } from '@nestjs/common'
import { CreateTestDtoSchema } from './dto/create-vocational-test.dto'
import { VocationalTestService } from './vocational-test.service'

@Controller('/vocational-test')
export class VocationalTestController {
  constructor(private vocationaltestService: VocationalTestService) {}

  @Post()
  async handle(@Body() createTestDto: CreateTestDtoSchema) {
    return this.vocationaltestService.create(createTestDto)
  }
}
