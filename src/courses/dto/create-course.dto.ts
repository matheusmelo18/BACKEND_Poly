import { z } from 'zod'

export const CreateCourseDto = z.object({
  name: z.string(),
})

export type CreateCourseDtoSchema = z.infer<typeof CreateCourseDto>
