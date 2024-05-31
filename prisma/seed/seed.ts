import { PrismaClient } from '@prisma/client'
import { ISeed } from './models/interface/iseed-model'
import { SeedCourses } from './models/seed-courses'
import { SeedIntelligenceTypes } from './models/seed-intelligenceTypes'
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
  const seedIntelligence = new SeedIntelligenceTypes()

  const workerUsers = new Seed(seedUsers)
  const workerCourses = new Seed(seedCourses)
  const workerIntelligence = new Seed(seedIntelligence)

  try {
    console.log("Starting workerCourses mocking...")
    await workerCourses.mockingDatabase(prisma)
    console.log("Finished workerCourses mocking.")

    console.log("Starting workerUsers mocking...")
    await workerUsers.mockingDatabase(prisma)
    console.log("Finished workerUsers mocking.")

    console.log("Starting workerIntelligence mocking...")
    await workerIntelligence.mockingDatabase(prisma)
    console.log("Finished workerIntelligence mocking.")
  } catch (error) {
    console.error("Error during seeding:", error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
