/* eslint-disable camelcase */
import { TokenPayload } from '@/api/auth/jwt.strategy'
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateTestResultDtoSchema } from './dto/create-test-result.dto'

@Injectable()
export class TestResultsService {
  constructor(private prisma: PrismaService) {}

  async create(user: TokenPayload, body: CreateTestResultDtoSchema) {
    const { answer_values } = body

    const existingUser = await this.prisma.user.findUnique({
      where: {
        id: user.sub,
      },
    })

    if (!existingUser) {
      throw new NotFoundException('Usuário não encontrado!')
    }

    const existingIntelligenceType =
      await this.prisma.intelligenceType.findFirst({
        where: {
          name: 'LINGUISTICA',
        },
      })

    if (!existingIntelligenceType) {
      throw new NotFoundException('Tipo de Inteligência não existe!')
    }

    // const bestScore = await this.prisma.question.findMany({
    //   where: {
    //     id: existingIntelligenceType.id,
    //   },
    // })

    await this.prisma.testResult.create({
      data: {
        user: {
          connect: {
            id: user.sub,
          },
        },
        total_score: 100,
        intell_type: {
          connect: {
            id: existingIntelligenceType.id,
          },
        },
      },
    })
  }
}
