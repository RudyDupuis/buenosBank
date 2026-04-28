<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    mode?: 'login' | 'register'
  }>(),
  { mode: 'login' },
)

const emit = defineEmits<{
  success: []
}>()

const { login, register, isLoading, error } = useAuth()

const isLogin = ref(props.mode === 'login')

const email = ref('')
const name = ref('')
const password = ref('')
const formError = ref<string | null>(null)

watch(isLogin, () => {
  formError.value = null
  email.value = ''
  name.value = ''
  password.value = ''
})

async function handleSubmit() {
  formError.value = null

  if (!email.value || !password.value || (!isLogin.value && !name.value)) {
    formError.value = 'Please fill in all fields'
    return
  }

  try {
    if (isLogin.value) {
      await login(email.value, password.value)
    } else {
      await register(email.value, name.value, password.value)
    }
    emit('success')
  } catch {
    formError.value = error.value ?? 'An error occurred'
  }
}
</script>

<template>
  <div class="bg-white rounded-2xl shadow-lg p-8">
    <h2 class="text-2xl font-bold text-bueno-900 mb-6">
      {{ isLogin ? 'Connexion' : 'Créer un compte' }}
    </h2>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          v-model="email"
          type="email"
          required
          autocomplete="email"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bueno-400 focus:border-transparent outline-none transition"
          placeholder="you@example.com"
        />
      </div>

      <div v-if="!isLogin">
        <label class="block text-sm font-medium text-gray-700 mb-1">Nom</label>
        <input
          v-model="name"
          type="text"
          required
          autocomplete="name"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bueno-400 focus:border-transparent outline-none transition"
          placeholder="Your name"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
        <input
          v-model="password"
          type="password"
          required
          autocomplete="current-password"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bueno-400 focus:border-transparent outline-none transition"
          placeholder="••••••••"
        />
      </div>

      <div v-if="formError" class="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">
        {{ formError }}
      </div>

      <button
        type="submit"
        :disabled="isLoading"
        class="w-full bg-bueno-600 hover:bg-bueno-700 disabled:opacity-50 text-white font-semibold py-2.5 px-4 rounded-lg transition"
      >
        <span v-if="isLoading">Chargement…</span>
        <span v-else>{{ isLogin ? 'Se connecter' : 'Créer le compte' }}</span>
      </button>
    </form>

    <p class="mt-6 text-center text-sm text-gray-600">
      <span v-if="isLogin">Pas encore de compte ?</span>
      <span v-else>Déjà un compte ?</span>
      <button
        type="button"
        class="ml-1 text-bueno-600 hover:underline font-medium"
        @click="isLogin = !isLogin"
      >
        {{ isLogin ? 'Créer un compte' : 'Se connecter' }}
      </button>
    </p>
  </div>
</template>
