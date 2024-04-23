import { z } from 'zod'

export const CreateTestDto = z.object({
  description: z.string(),
  scoreTotal: z.number(),
  role: z.enum(['USER', 'ADMIN']),
})

export type CreateTestDtoSchema = z.infer<typeof CreateTestDto>
