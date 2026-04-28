import { prisma } from '../utils/prisma'

export default defineEventHandler(async (event) => {
  const auth = event.context.auth
  if (!auth) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }

  const user = await prisma.user.findUnique({
    where: { id: auth.userId },
    select: {
      balance: true,
      transactions: {
        orderBy: { createdAt: 'desc' },
        take: 10,
        select: { id: true, amount: true, type: true, createdAt: true },
      },
    },
  })

  if (!user) {
    throw createError({ statusCode: 404, message: 'User not found' })
  }

  return {
    balance: user.balance,
    recentTransactions: user.transactions,
  }
})
