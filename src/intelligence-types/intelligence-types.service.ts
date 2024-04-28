import { PrismaService } from '@/persistence/prisma/prisma.service'
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common'
import { CreateIntelligenceTypeDtoSchema } from './dto/create-intelligence-type.dto'

@Injectable()
export class IntelligenceTypesService {
  constructor(private prisma: PrismaService) {}

  normalize_name(name) {
    return name
      .normalize('NFD') // Normalize to decompose diacritics
      .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
      .replace(/[^a-zA-Z0-9 _-]/g, '') // Remove some special characters
      .replace(/ /g, '-') // Replace spaces with hyphens
      .toUpperCase() // Convert to uppercase
  }

  async create(body: CreateIntelligenceTypeDtoSchema) {
    const { description, name, courses } = body

    const existingIntelligenceType =
      await this.prisma.intelligenceType.findFirst({
        where: {
          name,
        },
      })

    if (existingIntelligenceType) {
      throw new ConflictException('Tipo de Inteligência já cadastrado!')
    }

    const courseNames =
      courses?.map((course) => this.normalize_name(course.name)) ?? []

    const existingCourses = await this.prisma.course.findMany({
      where: {
        name: {
          in: courseNames,
        },
      },
    })

    if (existingCourses.length !== courseNames.length) {
      throw new NotFoundException('Um ou mais tipos de curso não existem')
    }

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
        name: this.normalize_name(name),
        course: {
          connect: existingCourses.map((course) => ({
            id: course.id,
          })),
        },
      },
    })
  }
}
