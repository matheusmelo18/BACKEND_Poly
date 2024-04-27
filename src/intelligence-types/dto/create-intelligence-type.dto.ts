import { z } from 'zod'

export const CreateIntelligenceTypeDto = z.object({
  description: z.string(),
  name: z.string(),
})

export type CreateIntelligenceTypeDtoSchema = z.infer<
  typeof CreateIntelligenceTypeDto
>
