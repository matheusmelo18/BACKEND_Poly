import { Controller, Post, UseGuards } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'
import { CurrentUser } from '../auth/current-user-decorator'
import { TokenPayload } from '../auth/jwt.strategy'

@Controller('/temp-route')
@UseGuards(AuthGuard('jwt'))
export class TempRoute {
  constructor() {}

  @Post()
  async handle(@CurrentUser() user: TokenPayload) {
    return 'ok'
  }
}
