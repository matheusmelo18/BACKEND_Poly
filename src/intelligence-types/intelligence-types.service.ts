import { PrismaService } from '@/persistence/prisma/prisma.service'
import { ConflictException, Injectable } from '@nestjs/common'
import { CreateIntelligenceTypeDtoSchema } from './dto/create-intelligence-type.dto'

@Injectable()
export class IntelligenceTypesService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateIntelligenceTypeDtoSchema) {
    const { description, name } = body

    if (description.length > 200) {
      throw new Error('A descrição não pode ter mais de 200 caracteres')
    }

    function normalize(name: string): string {
      return name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/ç/g, 'c')
        .toUpperCase()
    }

    function nameValid(name: string): boolean {
      const regex = /^[a-zA-Z]+$/
      return regex.test(normalize(name))
    }

    class InvalidNameException extends ConflictException {
      constructor() {
        super('Números não são permitidos em nomes')
      }
    }

    if (nameValid(name) === false) {
      throw new InvalidNameException()
    }

    const normalizedName = normalize(name)

    const sameIntelligenceType = await this.prisma.intelligenceType.findUnique({
      where: { name: normalizedName },
    })

    if (sameIntelligenceType) {
      throw new ConflictException('Área do conhecimento já cadastrada!')
    }

    await this.prisma.intelligenceType.create({
      data: {
        description,
        name,
        course: {},
      },
    })
  }
}
