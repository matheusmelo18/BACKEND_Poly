import { PrismaClient } from '@prisma/client'
import { ISeed } from './models/interface/iseed-model'
import { SeedCourses } from './models/seed-courses'
import { SeedUsers } from './models/seed-users'

class Seed {
  private seed: ISeed

  constructor(seedList: ISeed) {
    this.seed = seedList
  }

  async mockingDatabase(prisma: PrismaClient) {
    await this.seed.mocking(prisma)
  }
}

const prisma = new PrismaClient()

async function main() {
  const seedUsers = new SeedUsers()
  const seedCourses = new SeedCourses()
  // const seedIntelligence = new SeedIntelligenceTypes()

  const workerUsers = new Seed(seedUsers)
  const workerCourses = new Seed(seedCourses)
  // const workerIntelligence = new Seed(seedIntelligence)

  try {
    await workerUsers.mockingDatabase(prisma)
    await workerCourses.mockingDatabase(prisma)
    // await workerIntelligence.mockingDatabase(prisma)
  } catch (error) {
    console.error(error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
