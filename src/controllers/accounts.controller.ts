import { CreateAccountDtoSchema } from '@/dtos/create-account.dto'
import { AccountsService } from '@/services/accounts.service'
import { Body, Controller, Post } from '@nestjs/common'

@Controller('/accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Post()
  async handle(@Body() createAccountDto: CreateAccountDtoSchema) {
    return this.accountsService.create(createAccountDto)
  }
}
