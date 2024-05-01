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

    const questionNumbers = answer_values.map((av) => av.question_number)
    const questions = await this.prisma.question.findMany({
      where: { question_number: { in: questionNumbers } },
      include: { Intell_type: true },
    })

    if (questions.length !== answer_values.length) {
      throw new NotFoundException(
        'Uma ou mais perguntas não foram encontradas.',
      )
    }

    const intelligenceTypeScores = {}

    answer_values.forEach((answer) => {
      const question = questions.find(
        (q) => q.question_number === answer.question_number,
      )
      if (question && question.intell_type_id) {
        if (!intelligenceTypeScores[question.intell_type_id]) {
          intelligenceTypeScores[question.intell_type_id] = 0
        }
        intelligenceTypeScores[question.intell_type_id] += answer.question_value
      }
    })

    const entries = Object.entries(intelligenceTypeScores) as [string, number][]
    const [maxIntellTypeId, maxScore] = entries.reduce(
      (max, current) => (current[1] > max[1] ? current : max),
      ['', 0] as [string, number],
    )

    if (!maxIntellTypeId) {
      throw new NotFoundException('Tipo de inteligência não encontrado.')
    }

    console.log(`max_score: ${maxScore}`)
    console.log(`intel_type_id: ${maxIntellTypeId}`)

    await this.prisma.testResult.create({
      data: {
        user: {
          connect: {
            id: user.sub,
          },
        },
        total_score: maxScore,
        intell_type: {
          connect: {
            id: maxIntellTypeId,
          },
        },
      },
    })
  }
}
