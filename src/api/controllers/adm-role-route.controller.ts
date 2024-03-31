import { Controller, Post, UseGuards } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'
import { CurrentUser } from '../auth/current-user-decorator'
import { TokenPayload } from '../auth/jwt.strategy'
import { RoleGuard } from '../auth/role.guard'
import { Roles } from '../auth/roles.decorator'

@Controller('/adm-role-route')
export class AdmRoleRoute {
  constructor() {}

  @Roles('ADMIN')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Post()
  async handle(@CurrentUser() user: TokenPayload) {
    return 'ok'
  }
}
