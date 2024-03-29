import { z } from 'zod'

export const CreateAccountDto = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string(),
  birthdate: z.string(),
  role: z.enum(['USER', 'ADMIN']),
  education: z.enum([
    'FUNDAMENTAL',
    'MEDIO',
    'GRADUACAO',
    'POSGRADUACAO',
    'MESTRADO',
    'DOUTORADO',
  ]),
  gender: z.enum(['HOMEM', 'MULHER', 'OUTRO']),
})

export type CreateAccountDtoSchema = z.infer<typeof CreateAccountDto>
