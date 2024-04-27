import { PrismaModule } from '@/persistence/prisma/prisma.module'
import { Module } from '@nestjs/common'
import { AccountsController } from '../controllers/accounts.controller'
import { AccountsService } from '../services/accounts.service'

@Module({
  controllers: [AccountsController],
  providers: [AccountsService],
  imports: [PrismaModule],
})
export class AccountsModule {}
