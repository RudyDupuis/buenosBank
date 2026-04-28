import type { Transaction } from '~/types'

const balance = ref<number>(0)
const transactions = ref<Transaction[]>([])
const isLoading = ref(false)
const error = ref<string | null>(null)

function getToken(): string | null {
  if (import.meta.server) return null
  return localStorage.getItem('auth_token')
}

function authHeaders() {
  const token = getToken()
  return token ? { Authorization: `Bearer ${token}` } : {}
}

async function fetchBalance(): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<{ balance: number; recentTransactions: Transaction[] }>('/api/balance', {
      headers: authHeaders(),
    })
    balance.value = data.balance
    transactions.value = data.recentTransactions
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to fetch balance'
  } finally {
    isLoading.value = false
  }
}

async function consumeOneBueno(): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<{ balance: number; transaction: Transaction }>('/api/balance/consume', {
      method: 'POST',
      headers: authHeaders(),
    })
    balance.value = data.balance
    transactions.value = [data.transaction, ...transactions.value].slice(0, 10)
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to consume Bueno'
    throw err
  } finally {
    isLoading.value = false
  }
}

async function getTransactionHistory(): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<{ transactions: Transaction[]; total: number }>('/api/transactions', {
      headers: authHeaders(),
    })
    transactions.value = data.transactions
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to fetch transactions'
  } finally {
    isLoading.value = false
  }
}

export function useBalance() {
  return {
    balance: readonly(balance),
    transactions: readonly(transactions),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchBalance,
    consumeOneBueno,
    getTransactionHistory,
  }
}
