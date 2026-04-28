import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const auth = event.context.auth
  if (!auth) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }

  const query = getQuery(event)
  const limit = Math.min(Number(query.limit ?? 50), 100)
  const offset = Number(query.offset ?? 0)

  const transactions = await prisma.transaction.findMany({
    where: { userId: auth.userId },
    orderBy: { createdAt: 'desc' },
    take: limit,
    skip: offset,
    select: { id: true, amount: true, type: true, createdAt: true },
  })

  const total = await prisma.transaction.count({ where: { userId: auth.userId } })

  return { transactions, total, limit, offset }
})
