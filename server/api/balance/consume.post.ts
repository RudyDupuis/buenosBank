import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const auth = event.context.auth
  if (!auth) {
    throw createError({ statusCode: 401, message: 'Unauthorized' })
  }

  const user = await prisma.user.findUnique({
    where: { id: auth.userId },
    select: { balance: true },
  })

  if (!user) {
    throw createError({ statusCode: 404, message: 'User not found' })
  }

  if (user.balance <= 0) {
    throw createError({ statusCode: 400, message: 'Insufficient balance' })
  }

  const [updatedUser, transaction] = await prisma.$transaction([
    prisma.user.update({
      where: { id: auth.userId },
      data: { balance: { decrement: 1 } },
      select: { balance: true },
    }),
    prisma.transaction.create({
      data: {
        userId: auth.userId,
        amount: -1,
        type: 'CONSUME',
      },
    }),
  ])

  return {
    balance: updatedUser.balance,
    transaction,
  }
})
