import { Body, Controller, Post } from '@nestjs/common'
import { CreateTestResultDtoSchema } from './dto/create-test-result.dto'
import { TestResultsService } from './test-results.service'

@Controller('/test-results')
export class TestResultsController {
  constructor(private readonly testResultsService: TestResultsService) {}

  @Post()
  async handle(@Body() createTestResultDto: CreateTestResultDtoSchema) {
    return this.testResultsService.create(createTestResultDto)
  }
}
