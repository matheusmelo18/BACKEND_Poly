import { CurrentUser } from '@/api/auth/current-user-decorator'
import { TokenPayload } from '@/api/auth/jwt.strategy'
import { RoleGuard } from '@/api/auth/role.guard'
import { Roles } from '@/api/auth/roles.decorator'
import { Body, Controller, Post, UseGuards } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'
import { CreateTestResultDtoSchema } from './dto/create-test-result.dto'
import { TestResultsService } from './test-results.service'

@Controller('/test-results')
export class TestResultsController {
  constructor(private readonly testResultsService: TestResultsService) {}

  @Roles('USER')
  @UseGuards(AuthGuard('jwt'), RoleGuard)
  @Post()
  async handle(
    @CurrentUser() user: TokenPayload,
    @Body() createTestResultDto: CreateTestResultDtoSchema,
  ) {
    return this.testResultsService.create(user, createTestResultDto)
  }
}
