<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const { redirectIfAuthenticated } = useAuthGuard()
await redirectIfAuthenticated()

async function onSuccess() {
  await navigateTo('/dashboard')
}
</script>

<template>
  <AuthForm mode="register" @success="onSuccess" />
</template>
