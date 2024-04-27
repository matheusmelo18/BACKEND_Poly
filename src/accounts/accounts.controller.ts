import { Body, Controller, Post } from '@nestjs/common'
import { AccountsService } from './accounts.service'
import { CreateAccountDtoSchema } from './dto/create-account.dto'

@Controller('/accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  @Post()
  async handle(@Body() createAccountDto: CreateAccountDtoSchema) {
    return this.accountsService.create(createAccountDto)
  }
}
