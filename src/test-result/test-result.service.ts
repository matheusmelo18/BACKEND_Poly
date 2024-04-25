import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'
import { CreateTestResultDtoSchema } from './dto/create-test-result.dto'

@Injectable()
export class TestResultService {
  constructor(private prisma: PrismaService) {}

  async create(body: CreateTestResultDtoSchema) {}
}
