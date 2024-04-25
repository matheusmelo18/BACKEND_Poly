import { z } from 'zod'

export const CreateResultDto = z.object({
  description: z.string(),
  course: z.object(),
})

export type CreateTestResultDtoSchema = z.infer<typeof CreateResultDto>
