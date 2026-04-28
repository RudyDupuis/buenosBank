import { prisma } from '../../../utils/prisma'

export default defineEventHandler(async (event) => {
  const auth = event.context.auth
  if (!auth) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }
  if (auth.role !== 'ADMIN') {
    throw createError({ statusCode: 403, message: 'Forbidden' })
  }

  const [totalUsers, totalBuenos, recentTransactions] = await Promise.all([
    prisma.user.count(),
    prisma.user.aggregate({ _sum: { balance: true } }),
    prisma.transaction.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20,
      select: {
        id: true,
        amount: true,
        type: true,
        createdAt: true,
        user: { select: { id: true, name: true, email: true } },
      },
    }),
  ])

  const topUsers = await prisma.user.findMany({
    orderBy: { balance: 'desc' },
    take: 5,
    select: { id: true, name: true, email: true, balance: true },
  })

  return {
    totalUsers,
    totalBuenos: totalBuenos._sum.balance ?? 0,
    recentTransactions,
    topUsers,
  }
})
