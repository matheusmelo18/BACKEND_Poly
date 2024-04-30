import { AuthController } from '@/controllers/auth.controller'
import { PrismaService } from '@/persistence/prisma/prisma.service'
import { UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test, TestingModule } from '@nestjs/testing'
import { Role } from '@prisma/client'
import { compare } from 'bcryptjs'
import { deepEqual, instance, mock, when } from 'ts-mockito'
import { beforeEach, describe, expect, it } from 'vitest'

describe('AuthController', () => {
  let controller: AuthController
  let prismaServiceMock: PrismaService
  let jwtServiceMock: JwtService

  beforeEach(async () => {
    prismaServiceMock = mock(PrismaService)
    jwtServiceMock = mock(JwtService)

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        { provide: PrismaService, useValue: instance(prismaServiceMock) },
        { provide: JwtService, useValue: instance(jwtServiceMock) },
      ],
    }).compile()

    controller = module.get<AuthController>(AuthController)
  })

  it('should authenticate user correctly', async () => {
    const user = {
      id: '1',
      email: 'test@test.com',
      password: 'hashedPassword',
      role: Role.USER,
      name: 'John Doe',
      birthdate: null, // Assuming birthdate can be null
      education: null, // Assuming education can be null
      gender: null, // Assuming gender can be null
    }

    when(
      prismaServiceMock.user.findUnique(
        deepEqual({ where: { email: 'test@test.com' } }),
      ),
    ).thenReturn(Promise.resolve(user))
    when(compare('password', user.password)).thenResolve(true)

    const result = await controller.handle({
      email: 'test@test.com',
      password: 'password',
    })

    expect(result).toEqual({
      access_token: expect.any(String),
      user_role: user.role,
    })
  })

  it('should throw error if user not found', async () => {
    when(
      prismaServiceMock.user.findUnique(
        deepEqual({ where: { email: 'wrong@test.com' } }),
      ),
    ).thenReturn(Promise.resolve(null))

    await expect(
      controller.handle({ email: 'wrong@test.com', password: 'password' }),
    ).rejects.toThrow(UnauthorizedException)
  })

  // Add more tests here to cover other edge cases
})
