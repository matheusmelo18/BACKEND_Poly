import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { CreateTestDtoSchema } from './dto/create-vocational-test.dto'

@Injectable()
export class VocationalTestService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateTestDtoSchema) {
    const { description, scoreTotal, role } = body

    await this.prisma.
  }
}
