import { PrismaClient } from '@prisma/client'
import { ISeed } from './models/interface/iseed-model'
import { SeedCourses } from './models/seed-courses'
import { SeedUsers } from './models/seed-users'

class Seed {
  private seeds: ISeed[]

  constructor(seedList?: ISeed[]) {
    this.seeds = seedList || []
  }

  async mockingDatabase(prisma: PrismaClient, seedList?: ISeed[]) {
    seedList?.forEach((seed) => {
      seed.mocking(prisma)
    })
  }
}

const prisma = new PrismaClient()
const listSeed = [new SeedUsers(), new SeedCourses()]
const worker = new Seed(listSeed)

worker
  .mockingDatabase(prisma, listSeed)
  .catch((res) => console.log(res))
  .finally(async () => {
    prisma.$disconnect()
  })
