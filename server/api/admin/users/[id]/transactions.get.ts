import { prisma } from '../../../../utils/prisma'

export default defineEventHandler(async (event) => {
  const auth = event.context.auth
  if (!auth) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }
  if (auth.role !== 'ADMIN') {
    throw createError({ statusCode: 403, message: 'Forbidden' })
  }

  const id = Number(getRouterParam(event, 'id'))
  if (isNaN(id)) {
    throw createError({ statusCode: 400, message: 'Invalid user id' })
  }

  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) {
    throw createError({ statusCode: 404, message: 'User not found' })
  }

  const query = getQuery(event)
  const limit = Math.min(Number(query.limit ?? 50), 100)
  const offset = Number(query.offset ?? 0)

  const transactions = await prisma.transaction.findMany({
    where: { userId: id },
    orderBy: { createdAt: 'desc' },
    take: limit,
    skip: offset,
    select: { id: true, amount: true, type: true, createdAt: true },
  })

  const total = await prisma.transaction.count({ where: { userId: id } })

  return { transactions, total, limit, offset }
})
