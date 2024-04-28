import { Body, Controller, Post } from '@nestjs/common'
import { CreateAccountDtoSchema } from '../dtos/create-account.dto'
import { AccountsService } from '../services/accounts.service'

@Controller('/accounts')
export class AccountsController {
  constructor(private accountsService: AccountsService) {}

  @Post()
  async handle(@Body() createAccountDto: CreateAccountDtoSchema) {
    return this.accountsService.create(createAccountDto)
  }
}
