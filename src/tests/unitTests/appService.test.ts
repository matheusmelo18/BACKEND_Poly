import { AppController } from '@/controllers/app.controller'
import { AppService } from '@/services/app.service'
import { Test, TestingModule } from '@nestjs/testing'
import { beforeEach, describe, expect, it, vi } from 'vitest'

describe('AppController', () => {
  let appController: AppController

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: {
            getHealth: vi.fn(() => 'App is alive!'),
          },
        },
      ],
    }).compile()

    appController = app.get<AppController>(AppController)
  })

  describe('getHello', () => {
    it('should return "App is alive!"', () => {
      expect(appController.getHello()).toBe('App is alive!')
    })
  })
})
