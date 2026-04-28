import { prisma } from '../../../utils/prisma'
import { hashPassword } from '../../../utils/hash'
import { generateToken } from '../../../utils/jwt'

export default defineEventHandler(async (event) => {
  const auth = event.context.auth
  if (!auth) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }
  if (auth.role !== 'ADMIN') {
    throw createError({ statusCode: 403, message: 'Forbidden' })
  }

  const body = await readBody(event)
  const { email, name, role, initialBalance, password: customPassword } = body ?? {}

  if (!email || !name) {
    throw createError({ statusCode: 400, message: 'Email and name are required' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw createError({ statusCode: 400, message: 'Invalid email format' })
  }

  const validRoles = ['USER', 'ADMIN']
  const userRole = role && validRoles.includes(role) ? role : 'USER'

  const balance = initialBalance !== undefined ? Math.max(0, Number(initialBalance)) : 0

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) {
    throw createError({ statusCode: 409, message: 'Email already in use' })
  }

  const generatedPassword = customPassword || Math.random().toString(36).slice(-10)
  const hashedPassword = await hashPassword(generatedPassword)

  const user = await prisma.user.create({
    data: { email, name, password: hashedPassword, role: userRole, balance },
    select: { id: true, email: true, name: true, role: true, balance: true, createdAt: true },
  })

  if (balance > 0) {
    await prisma.transaction.create({
      data: {
        userId: user.id,
        amount: balance,
        type: 'CREDIT',
      },
    })
  }

  const token = generateToken(user.id, user.role)

  return { user, token, password: generatedPassword }
})
