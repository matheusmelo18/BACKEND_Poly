import { z } from 'zod'

export const CreateResultDto = z.object({
  description: z.string(),
})

export type CreateTestResultDtoSchema = z.infer<typeof CreateResultDto>
