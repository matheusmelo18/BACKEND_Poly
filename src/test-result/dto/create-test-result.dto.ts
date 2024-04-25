import { z } from 'zod'

export const CreateResultDto = z.object({})

export type CreateTestResultDtoSchema = z.infer<typeof CreateResultDto>
