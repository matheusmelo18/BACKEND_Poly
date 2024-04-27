import { Body, Controller, Post } from '@nestjs/common'
import { CreateQuestionDtoSchema } from './dto/create-question.dto'
import { QuestionsService } from './questions.service'

@Controller('/questions')
export class QuestionsController {
  constructor(private readonly questionsService: QuestionsService) {}

  @Post()
  create(@Body() createQuestionDto: CreateQuestionDtoSchema) {
    return this.questionsService.create(createQuestionDto)
  }
}
