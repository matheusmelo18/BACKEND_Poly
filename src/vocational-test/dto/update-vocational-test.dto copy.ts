import { z } from 'zod'
import { CreateTestDto } from './create-vocational-test.dto'

export const UpdateTestDto = CreateTestDto

export type UpdateTestDtoSchema = z.infer<typeof UpdateTestDto>
