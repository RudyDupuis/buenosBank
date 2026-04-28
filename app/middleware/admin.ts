export default defineNuxtRouteMiddleware(async () => {
  const { isAuthenticated, fetchUser, currentUser } = useAuth()

  if (!isAuthenticated.value) {
    await fetchUser()
  }

  if (!isAuthenticated.value) {
    return navigateTo('/auth/login')
  }

  if (currentUser.value?.role !== 'ADMIN') {
    return navigateTo('/dashboard')
  }
})
