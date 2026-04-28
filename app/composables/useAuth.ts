import type { User, AuthResponse } from '~/types'

const currentUser = useState<User | null>('auth.user', () => null)
const isLoading = ref(false)
const error = ref<string | null>(null)

const isAuthenticated = computed(() => currentUser.value !== null)

function getToken(): string | null {
  if (import.meta.server) return null
  return localStorage.getItem('auth_token')
}

function setToken(token: string): void {
  localStorage.setItem('auth_token', token)
}

function clearToken(): void {
  localStorage.removeItem('auth_token')
}

async function fetchUser(): Promise<void> {
  const token = getToken()
  if (!token) return

  try {
    const user = await $fetch<User>('/api/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    })
    currentUser.value = user
  } catch {
    clearToken()
    currentUser.value = null
  }
}

async function login(email: string, password: string): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
    setToken(data.token)
    currentUser.value = data.user
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Login failed'
    throw err
  } finally {
    isLoading.value = false
  }
}

async function register(email: string, name: string, password: string): Promise<void> {
  isLoading.value = true
  error.value = null
  try {
    const data = await $fetch<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: { email, name, password },
    })
    setToken(data.token)
    currentUser.value = data.user
  } catch (err: unknown) {
    const e = err as { data?: { message?: string }; message?: string }
    error.value = e?.data?.message ?? e?.message ?? 'Registration failed'
    throw err
  } finally {
    isLoading.value = false
  }
}

async function logout(): Promise<void> {
  isLoading.value = true
  try {
    const token = getToken()
    if (token) {
      await $fetch('/api/auth/logout', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
    }
  } finally {
    clearToken()
    currentUser.value = null
    isLoading.value = false
    await navigateTo('/auth/login')
  }
}

export function useAuth() {
  return {
    currentUser: readonly(currentUser),
    isAuthenticated,
    isLoading: readonly(isLoading),
    error: readonly(error),
    login,
    register,
    logout,
    fetchUser,
  }
}
