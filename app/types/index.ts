import type { Role, TransactionType } from '@prisma/client'

export interface User {
  id: number
  email: string
  name: string
  role: Role
  balance: number
  createdAt: string
  updatedAt: string
}

export interface Transaction {
  id: number
  amount: number
  type: TransactionType
  createdAt: string
}

export interface TransactionWithUser extends Transaction {
  user: { id: number; name: string; email: string }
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

export interface AdminStats {
  totalUsers: number
  totalBuenos: number
  recentTransactions: TransactionWithUser[]
  topUsers: { id: number; name: string; email: string; balance: number }[]
}

export interface AdminUser {
  id: number
  email: string
  name: string
  role: Role
  balance: number
  createdAt: string
}
