import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { CreateCourseDtoSchema } from './dto/create-course.dto'

@Injectable()
export class CoursesService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateCourseDtoSchema) {
    const { name } = body

    await this.prisma.course.create({
      data: {
        name,
        intell_type: {},
      },
    })
  }
}
