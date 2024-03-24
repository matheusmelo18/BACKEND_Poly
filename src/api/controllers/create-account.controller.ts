import { PrismaService } from '@/persistence/prisma/prisma.service'
import {
  Body,
  ConflictException,
  Controller,
  Post,
  UsePipes,
} from '@nestjs/common'
import { hash } from 'bcryptjs'
import { z } from 'zod'
import { ZodValidationPipe } from '../pipes/zod-validation-pipe'

const createAccountBodySchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string(),
  birthdate: z.string(),
  role: z.enum(['USER', 'ADMIN']),
  education: z.enum([
    'FUNDAMENTAL',
    'MEDIO',
    'GRADUACAO',
    'POSGRADUACAO',
    'MESTRADO',
    'DOUTORADO',
  ]),
  gender: z.enum(['HOMEM', 'MULHER', 'OUTRO']),
})

type CreateAccountBodySchema = z.infer<typeof createAccountBodySchema>

@Controller('/accounts')
export class CreateAccountController {
  constructor(private prisma: PrismaService) {}

  @Post()
  @UsePipes(new ZodValidationPipe(createAccountBodySchema))
  async handle(@Body() body: CreateAccountBodySchema) {
    const { name, email, password, birthdate, role, education, gender } = body

    const userWithSameEmail = await this.prisma.user.findUnique({
      where: {
        email,
      },
    })

    if (userWithSameEmail) {
      throw new ConflictException('Usuário já cadastrado!')
    }

    const encryptedPassword = await hash(password, 8)

    const birthdateToDateTime = new Date(birthdate).toISOString()

    await this.prisma.user.create({
      data: {
        name,
        email,
        password: encryptedPassword,
        birthdate: birthdateToDateTime,
        role,
        education,
        gender,
      },
    })
  }
}
