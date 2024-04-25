import { Body, Controller, Post } from '@nestjs/common'
import { CreateTestResultDtoSchema } from './dto/create-test-result.dto'
import { TestResultService } from './test-result.service'

@Controller(',test-result')
export class TestResultController {
  constructor(private testResultService: TestResultService) {}

  @Post()
  async handle(@Body() createResultDto: CreateTestResultDtoSchema) {
    return this.testResultService.create(createResultDto)
  }
}
