import type { AdminUser, AdminStats, Transaction } from '~/types'

const users = ref<AdminUser[]>([])
const statistics = ref<AdminStats | null>(null)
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

async function fetchAllUsers(): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    users.value = await $fetch<AdminUser[]>('/api/admin/users', {
      headers: authHeaders(),
    })
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to fetch users'
  } finally {
    isLoading.value = false
  }
}

async function updateUserBalance(userId: number, amount: number, reason?: string): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<{ user: AdminUser }>(`/api/admin/users/${userId}/balance`, {
      method: 'POST',
      headers: authHeaders(),
      body: { amount, reason },
    })
    const idx = users.value.findIndex((u) => u.id === userId)
    if (idx !== -1) users.value[idx] = { ...users.value[idx], balance: data.user.balance }
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to update balance'
    throw err
  } finally {
    isLoading.value = false
  }
}

async function createUser(
  email: string,
  name: string,
  role: string,
  initialBalance: number,
  password?: string,
): Promise<{ user: AdminUser; password: string }> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<{ user: AdminUser; password: string }>('/api/admin/users', {
      method: 'POST',
      headers: authHeaders(),
      body: { email, name, role, initialBalance, password },
    })
    users.value.push(data.user)
    return data
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to create user'
    throw err
  } finally {
    isLoading.value = false
  }
}

async function deleteUser(userId: number): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    await $fetch(`/api/admin/users/${userId}`, {
      method: 'DELETE',
      headers: authHeaders(),
    })
    users.value = users.value.filter((u) => u.id !== userId)
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to delete user'
    throw err
  } finally {
    isLoading.value = false
  }
}

async function getStatistics(): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    statistics.value = await $fetch<AdminStats>('/api/admin/statistics', {
      headers: authHeaders(),
    })
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to fetch statistics'
  } finally {
    isLoading.value = false
  }
}

async function getUserTransactions(userId: number): Promise<Transaction[]> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<{ transactions: Transaction[] }>(`/api/admin/users/${userId}/transactions`, {
      headers: authHeaders(),
    })
    return data.transactions
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Failed to fetch user transactions'
    throw err
  } finally {
    isLoading.value = false
  }
}

export function useAdmin() {
  return {
    users: readonly(users),
    statistics: readonly(statistics),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchAllUsers,
    updateUserBalance,
    createUser,
    deleteUser,
    getStatistics,
    getUserTransactions,
  }
}
