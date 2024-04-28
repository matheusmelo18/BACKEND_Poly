/* eslint-disable camelcase */
import { TokenPayload } from '@/api/auth/jwt.strategy'
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { CreateTestResultDtoSchema } from './dto/create-test-result.dto'

@Injectable()
export class TestResultsService {
  constructor(private prisma: PrismaService) {}

  async create(user: TokenPayload, body: CreateTestResultDtoSchema) {
    const { total_score } = body

    await this.prisma.testResult.create({
      data: {
        user,
        total_score,
      },
    })
  }
}
