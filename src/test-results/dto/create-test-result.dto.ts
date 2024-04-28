import { z } from 'zod'

export const CreateTestResultDto = z.object({
  total_score: z.number(),
})

export type CreateTestResultDtoSchema = z.infer<typeof CreateTestResultDto>
