/* eslint-disable camelcase */
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateQuestionDtoSchema } from './dto/create-question.dto'

@Injectable()
export class QuestionsService {
  constructor(private prisma: PrismaService) {}

  normalize_name(name) {
    return name
      .normalize('NFD') // Normalize to decompose diacritics
      .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
      .replace(/[^a-zA-Z0-9 _-]/g, '') // Remove some special characters
      .replace(/ /g, '-') // Replace spaces with hyphens
      .toUpperCase() // Convert to uppercase
  }

  async create(body: CreateQuestionDtoSchema) {
    const { question_text, score_value, intelligence_name } = body

    const existingIntelligenceType =
      await this.prisma.intelligenceType.findFirst({
        where: {
          name: this.normalize_name(intelligence_name),
        },
      })

    if (!existingIntelligenceType) {
      throw new NotFoundException('Tipo de Inteligência não existe!')
    }

    await this.prisma.question.create({
      data: {
        question_text,
        score_value,
        Intell_type: {
          connect: {
            id: existingIntelligenceType.id,
          },
        },
      },
    })
  }
}
