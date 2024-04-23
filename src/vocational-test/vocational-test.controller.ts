import { Controller, Post } from '@nestjs/common'
import { VocationalTestService } from './vocational-test.service'

@Controller('/vocational-test')
export class VocationalTestController {
  constructor(private vocationaltestService: VocationalTestService) {}

  @Post()
  async handle() {
    return this.vocationaltestService.create()
  }
}
