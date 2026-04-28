import { prisma } from '../../utils/prisma'
import { hashPassword } from '../../utils/hash'
import { generateToken } from '../../utils/jwt'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, name, password } = body ?? {}

  if (!email || !name || !password) {
    throw createError({ statusCode: 400, message: 'Email, name and password are required' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw createError({ statusCode: 400, message: 'Invalid email format' })
  }

  if (password.length < 6) {
    throw createError({ statusCode: 400, message: 'Password must be at least 6 characters' })
  }

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    throw createError({ statusCode: 409, message: 'Email already in use' })
  }

  const hashedPassword = await hashPassword(password)

  const user = await prisma.user.create({
    data: { email, name, password: hashedPassword },
    select: { id: true, email: true, name: true, role: true, balance: true, createdAt: true, updatedAt: true },
  })

  const token = generateToken(user.id, user.role)

  return { user, token }
})
