import { Controller, Post, UseGuards } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'
import { TokenPayload } from '../api/auth/jwt.strategy'
import { CurrentUser } from '../commons/decorators/current-user-decorator'
import { Roles } from '../commons/decorators/roles.decorator'
import { RoleGuard } from '../commons/guards/role.guard'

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
