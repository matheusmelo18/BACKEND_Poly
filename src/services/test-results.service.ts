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

    // To Review: This function is not returning the correct answer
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
          intelligenceTypeScores[question.intell_type_id] = {
            score: 0,
            questionsCount: 0,
            questionsMaxScoreCount: 0,
            questionMaxScore: 0,
            questionMinScore: 0
          }
        }
        intelligenceTypeScores[question.intell_type_id].score += answer.answer_value
        intelligenceTypeScores[question.intell_type_id].questionsCount++
        
        if (answer.answer_value === 5){
          intelligenceTypeScores[question.intell_type_id].questionsMaxScoreCount++
        }
        if (answer.answer_value > intelligenceTypeScores[question.intell_type_id].questionMaxScore){
          intelligenceTypeScores[question.intell_type_id].questionMaxScore = answer.answer_value
        }
        if (answer.answer_value < intelligenceTypeScores[question.intell_type_id].questionMinScore){
          intelligenceTypeScores[question.intell_type_id].questionMinScore = answer.answer_value
        }
      }
    })

    const intelligenceTypeScoresAverage = this.averageAnswers(intelligenceTypeScores)

    return intelligenceTypeScoresAverage
  }

  private averageAnswers(intelligenceTypeScores) {
    const intelligenceTypeScoresAverage = {}
    const intelligenceTypes = Object.keys(intelligenceTypeScores);

    intelligenceTypes.forEach((intType) => {
      if (intelligenceTypeScoresAverage[intType] === undefined) {
        intelligenceTypeScoresAverage[intType] = {
          score: 0,
          questionsMaxScoreCount: intelligenceTypeScores[intType].questionsMaxScoreCount,
          questionMaxScore: intelligenceTypeScores[intType].questionMaxScore,
          questionMinScore: intelligenceTypeScores[intType].questionMinScore,
          questionCount: intelligenceTypeScores[intType].questionsCount
        }
      }
      intelligenceTypeScoresAverage[intType].score = intelligenceTypeScores[intType].score / intelligenceTypeScores[intType].questionCount
    })

    return intelligenceTypeScoresAverage
  }

  private findMaxScore(intelligenceTypeScores): {
    maxIntellTypeId: string
    maxScore: number
  } {
    let maxIntellType = {
      score: 0,
      questionsMaxScoreCount: 0,
      questionMaxScore: 0,
      questionMinScore: 0,
      questionCount: 0
    };

    let maxIntellTypeId = '';

    intelligenceTypeScores.forEach((intType) => {
      if (intType.score > maxIntellType.score) {
        maxIntellType = intelligenceTypeScores[intType]
        maxIntellTypeId = intType
      } else if (intType.score === maxIntellType.score) {
        if (intType.questionsMaxScoreCount > maxIntellType.questionsMaxScoreCount) {
          maxIntellType = intelligenceTypeScores[intType]
          maxIntellTypeId = intType
        } else if (intType.questionsMaxScoreCount === maxIntellType.questionsMaxScoreCount) {
          const intTypeVariance = intType.questionMaxScore - intType.questionMinScore
          const maxIntellTypeVariance = maxIntellType.questionMaxScore - maxIntellType.questionMinScore

          if (intTypeVariance > maxIntellTypeVariance) {
            maxIntellType = intelligenceTypeScores[intType]
            maxIntellTypeId = intType
          } else if (intTypeVariance === maxIntellTypeVariance) {
            if (intType.questionCount > maxIntellType.questionCount) {
              maxIntellType = intelligenceTypeScores[intType]
              maxIntellTypeId = intType
            }
          }
        }
      }
    })
    
    const maxScore = maxIntellType.score
    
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
