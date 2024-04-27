import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'

@Injectable()
export class RotaTesteService {
  constructor(private prisma: PrismaService) {}

  async create(createRota) {
    const { question, description, scoreTotal } = createRota

    await this.prisma.test.create({
      data: {
        question,
        description,
        scoreTotal,
      },
    })
  }
}
