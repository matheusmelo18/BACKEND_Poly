import { Controller, Post, UseGuards } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'
import { CurrentUser } from '../auth/current-user-decorator'
import { TokenPayload } from '../auth/jwt.strategy'

@Controller('/token-route')
@UseGuards(AuthGuard('jwt'))
export class TokenRoute {
  constructor() {}

  @Post()
  async handle(@CurrentUser() user: TokenPayload) {
    return 'ok'
  }
}
