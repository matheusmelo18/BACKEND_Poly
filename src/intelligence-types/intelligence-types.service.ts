import { PrismaService } from '@/persistence/prisma/prisma.service'
import { ConflictException, Injectable } from '@nestjs/common'
import { CreateIntelligenceTypeDtoSchema } from './dto/create-intelligence-type.dto'

@Injectable()
export class IntelligenceTypesService {
  constructor(private prisma: PrismaService) {}

  normalize(name: string): string {
    return name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ç/g, 'c')
      .replace(/[^a-zA-Z0-9 _-]/g, '')
      .replace(/ /g, '-')
      .toUpperCase()
  }

  nameValid(name: string): boolean {
    const regex = /^[a-zA-Z]+$/
    return regex.test(this.normalize(name))
  }

  async create(body: CreateIntelligenceTypeDtoSchema) {
    const { description, name } = body

    class InvalidNameException extends ConflictException {
      constructor() {
        super('Números não são permitidos em nomes')
      }
    }

    const normalizedName = this.normalize(name)

    if (this.nameValid(normalizedName) === false) {
      throw new InvalidNameException()
    }

    const sameIntelligenceType = await this.prisma.intelligenceType.findFirst({
      where: { name: normalizedName },
    })

    if (sameIntelligenceType) {
      throw new ConflictException('Área do conhecimento já cadastrada!')
    }

    if (description.length > 200) {
      throw new Error('A descrição não pode ter mais de 200 caracteres')
    }

    await this.prisma.intelligenceType.create({
      data: {
        description,
        name: normalizedName,
        course: {},
      },
    })
  }
}
