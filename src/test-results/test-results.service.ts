/* eslint-disable camelcase */
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { CreateTestResultDtoSchema } from './dto/create-test-result.dto'

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateTestResultDtoSchema) {
    const { total_score } = body

    await this.prisma.testResult.create({
      data: {
        total_score,
      },
    })
  }
}
