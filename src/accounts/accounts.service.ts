import { PrismaService } from '@/persistence/prisma/prisma.service'
import { ConflictException, Injectable, Post } from '@nestjs/common'
import { hash } from 'bcryptjs'
import { CreateAccountDtoSchema } from './dto/create-account.dto'

@Injectable()
export class AccountsService {
  constructor(private prisma: PrismaService) {}

  @Post('/accounts')
  async create(body: CreateAccountDtoSchema) {
    const { name, email, password, birthdate, role, education, gender } = body

    const userWithSameEmail = await this.prisma.user.findFirst({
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
