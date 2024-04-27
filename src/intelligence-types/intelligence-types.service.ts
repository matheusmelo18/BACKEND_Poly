import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { CreateIntelligenceTypeDtoSchema } from './dto/create-intelligence-type.dto'

@Injectable()
export class IntelligenceTypesService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateIntelligenceTypeDtoSchema) {
    const { description, name } = body

    await this.prisma.intelligenceType.create({
      data: {
        description,
        name,
        course: {},
      },
    })
  }
}
