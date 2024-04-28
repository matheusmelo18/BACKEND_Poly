import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable, NotFoundException } from '@nestjs/common'
import { CreateCourseDtoSchema } from './dto/create-course.dto'

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  normalize_name(name) {
    return name
      .normalize('NFD') // Normalize to decompose diacritics
      .replace(/[\u0300-\u036f]/g, '') // Remove diacritics
      .replace(/[^a-zA-Z0-9 ]/g, '') // Remove special characters
      .replace(/ /g, '-') // Replace spaces with hyphens
      .toUpperCase() // Convert to uppercase
  }

  async create(body: CreateCourseDtoSchema) {
    const { name, intelligences } = body

    const intelligenceNames =
      intelligences?.map((intelligence) =>
        this.normalize_name(intelligence.name),
      ) ?? []

    const checkIntelligences = await this.prisma.intelligenceType.findMany({
      where: {
        name: {
          in: intelligenceNames,
        },
      },
    })

    if (checkIntelligences.length !== intelligenceNames.length) {
      throw new NotFoundException(
        'Um ou mais tipos de inteligência não existem',
      )
    }

    await this.prisma.course.create({
      data: {
        name: this.normalize_name(name),
        intell_type: {
          create:
            intelligences?.map((intelligence) => ({
              name: intelligence.name.toUpperCase(),
              description: intelligence.description,
            })) ?? [],
        },
      },
    })
  }
}
