/* eslint-disable camelcase */
import { TokenPayload } from '@/auth/jwt.strategy'
import { CreateTestResultDtoSchema } from '@/dtos/create-test-result.dto'
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable, NotFoundException } from '@nestjs/common'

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
    const questions = await this.getQuestionsByNumbers(questionNumbers)

    if (questions.length !== answer_values.length) {
      throw new NotFoundException(
        'Uma ou mais perguntas não foram encontradas.',
      )
    }

    const intelligenceTypeScores = this.calcIntelligenceTypeScores(
      answer_values,
      questions,
    )

    const { maxIntellTypeId, maxScore } = this.findMaxScore(
      intelligenceTypeScores,
    )

    if (!maxIntellTypeId) {
      throw new NotFoundException('Tipo de inteligência não encontrado.')
    }

    const intelligenceNamesWithScores =
      await this.getIntelligenceNamesWithScores(intelligenceTypeScores)

    const maxIntellType = await this.prisma.intelligenceType.findFirst({
      where: {
        id: maxIntellTypeId,
      },
    })

    const maxIntellTypeName = maxIntellType?.name
    const maxIntellTypeDescription = maxIntellType?.description
    const maxIntellTypeCourses = await this.prisma.course.findMany({
      where: {
        intell_type: {
          some: {
            id: maxIntellTypeId,
          },
        },
      },
    })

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

    return {
      scores: intelligenceNamesWithScores,
      result: {
        maxIntellTypeName,
        maxIntellTypeDescription,
        maxIntellTypeCourses: maxIntellTypeCourses.map((course) => ({
          name: course.name,
          description: course.description,
        })),
        maxScore,
      },
    }
  }

  private async getQuestionsByNumbers(questionNumbers: number[]) {
    return this.prisma.question.findMany({
      where: { question_number: { in: questionNumbers } },
      include: { Intell_type: true },
    })
  }

  private calcIntelligenceTypeScores(answer_values, questions) {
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

    return intelligenceTypeScores
  }

  private findMaxScore(intelligenceTypeScores): {
    maxIntellTypeId: string
    maxScore: number
  } {
    const entries = Object.entries(intelligenceTypeScores) as [string, number][]
    const [maxIntellTypeId, maxScore] = entries.reduce(
      (max, current) => (current[1] > max[1] ? current : max),
      ['', 0] as [string, number],
    )

    return { maxIntellTypeId, maxScore }
  }

  private async getIntelligenceNamesWithScores(
    intelligenceTypeScores: Record<string, number>,
  ): Promise<Record<string, number>> {
    const intelligenceIds = Object.keys(intelligenceTypeScores)
    const intelligenceTypes = await this.prisma.intelligenceType.findMany({
      where: { id: { in: intelligenceIds } },
    })

    const intelligenceNames: Record<string, string> = intelligenceTypes.reduce(
      (item, current) => {
        item[current.id] = current.name
        return item
      },
      {} as Record<string, string>,
    )

    if (Object.keys(intelligenceNames).length === 0) {
      return {}
    }

    const intelligenceNamesWithScores: Record<string, number> = Object.entries(
      intelligenceTypeScores,
    ).reduce(
      (item, [id, score]) => {
        const name = intelligenceNames[id]
        if (name) {
          item[name] = score
        }
        return item
      },
      {} as Record<string, number>,
    )

    return intelligenceNamesWithScores
  }
}
