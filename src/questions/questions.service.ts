/* eslint-disable camelcase */
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { CreateQuestionDtoSchema } from './dto/create-question.dto'

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateQuestionDtoSchema) {
    const { question_text, score_value } = body

    await this.prisma.question.create({
      data: {
        question_text,
        score_value,
      },
    })
  }
}
