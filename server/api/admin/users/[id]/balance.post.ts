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

  const body = await readBody(event)
  const { amount, reason } = body ?? {}

  if (amount === undefined || amount === null) {
    throw createError({ statusCode: 400, message: 'Amount is required' })
  }

  const numericAmount = Number(amount)
  if (isNaN(numericAmount) || numericAmount === 0) {
    throw createError({ statusCode: 400, message: 'Amount must be a non-zero number' })
  }

  const target = await prisma.user.findUnique({
    where: { id },
    select: { balance: true },
  })

  if (!target) {
    throw createError({ statusCode: 404, message: 'User not found' })
  }

  const newBalance = target.balance + numericAmount
  if (newBalance < 0) {
    throw createError({ statusCode: 400, message: 'Resulting balance cannot be negative' })
  }

  const transactionType = numericAmount > 0 ? 'CREDIT' : 'DEBIT'

  const [updatedUser, transaction] = await prisma.$transaction([
    prisma.user.update({
      where: { id },
      data: { balance: { increment: numericAmount } },
      select: { id: true, email: true, name: true, role: true, balance: true },
    }),
    prisma.transaction.create({
      data: {
        userId: id,
        amount: numericAmount,
        type: transactionType,
        ...(reason ? { reason } : {}),
      },
    }),
  ])

  return { user: updatedUser, transaction }
})
