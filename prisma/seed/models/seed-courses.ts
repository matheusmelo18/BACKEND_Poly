import { ConflictException } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'
import { ISeed } from './interface/iseed-model'

const pathJsonCourses = '../resources/entities/json/courses.json'

export class SeedCourses implements ISeed {
  mocking(prisma: PrismaClient) {
    const coursesNamesList = this.fetchingCourses()

    coursesNamesList.forEach(async (courseName: string) => {
      await this.createCourse(prisma, courseName)
    })
  }

  private fetchingCourses() {
    let coursesFile
    try {
      coursesFile = require(pathJsonCourses)
    } catch (error) {
      throw new Error('Erro ao carregar arquivo de cursos')
    }
    return coursesFile.map((courseFile) => courseFile.name)
  }

  private async createCourse(prisma: PrismaClient, courseName: string) {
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
