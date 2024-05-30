import { ConflictException } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { ISeed } from './interface/iseed-model'

const pathJsonCourses = '../resources/entities/json/mocked-courses.json'

export class SeedCourses implements ISeed {
  mocking(prisma: PrismaClient) {
    const coursesNamesList = this.fetchingCourses()

    coursesNamesList.forEach(async (course) => {
      const courseName = course[0]
      const courseDescription = course[1]
      await this.createCourse(prisma, courseName, courseDescription)
    })
  }

  private fetchingCourses() {
    let coursesFile
    try {
      coursesFile = require(pathJsonCourses)
    } catch (error) {
      throw new Error('Erro ao carregar arquivo de cursos')
    }

    const courses = coursesFile.map((curso) => Object.entries(curso)[0])
    return courses
  }

  private async createCourse(
    prisma: PrismaClient,
    courseName: string,
    courseDescription: string,
  ) {
    const existingCourse = await prisma.course.findFirst({
      where: {
        name: courseName,
      },
    })

    if (existingCourse) {
      throw new ConflictException('Curso já cadastrado!')
    }

    const course = await prisma.course.create({
      data: {
        name: this.normalize_name(courseName),
        description: courseDescription,
      },
    })
    console.log('COURSE CREATED ', course)
  }

  private normalize_name(name: string) {
    return name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-zA-Z0-9 _-]/g, '')
      .replace(/ /g, '-')
      .toUpperCase()
  }
}
