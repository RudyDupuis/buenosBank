export function useAuthGuard() {
  const { isAuthenticated, currentUser } = useAuth()

  function requireAuth() {
    if (!isAuthenticated.value) {
      return navigateTo('/auth/login')
    }
  }

  function requireAdmin() {
    if (!isAuthenticated.value) {
      return navigateTo('/auth/login')
    }
    if (currentUser.value?.role !== 'ADMIN') {
      return navigateTo('/dashboard')
    }
  }

  function redirectIfAuthenticated() {
    if (isAuthenticated.value) {
      return navigateTo('/dashboard')
    }
  }

  return { requireAuth, requireAdmin, redirectIfAuthenticated }
}
