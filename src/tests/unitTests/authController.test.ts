import { AuthController } from '@/controllers/auth.controller'
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { JwtService } from '@nestjs/jwt'
import { beforeAll, vi } from 'vitest'

const mockPrismaService = {
  user: {
    findUnique: vi.fn().mockResolvedValue(null),
    create: vi.fn().mockResolvedValue({
      /* seu objeto de usuário simulado */
      name: 'andre',
      email: 'user@example.com',
      password: '123',
      birthdate: '2001-05-14',
      role: 'USER',
      education: 'GRADUACAO',
      gender: 'HOMEM',
    }),
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
let authController: AuthController

beforeAll(() => {
  authController = new AuthController(
    mockPrismaService as unknown as PrismaService,
    new JwtService(),
  )
})
