import type { Role } from '@prisma/client'

export interface User {
  id: number
  email: string
  name: string
  role: Role
  balance: number
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  user: User
  token: string
}

export interface JwtPayload {
  userId: number
  role: Role
  iat?: number
  exp?: number
}

export interface ApiError {
  statusCode: number
  message: string
}
