import { PrismaService } from '@/persistence/prisma/prisma.service'
import { Injectable } from '@nestjs/common'

@Injectable()
export class VocationalTestService {
  constructor(private prisma: PrismaService) {}

  async create() {}
}
