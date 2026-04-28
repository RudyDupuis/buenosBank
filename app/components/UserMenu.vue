<script setup lang="ts">
const { currentUser, logout, isLoading } = useAuth()

const open = ref(false)
const menuRef = ref<HTMLElement | null>(null)

function onClickOutside(event: MouseEvent) {
  if (menuRef.value && !menuRef.value.contains(event.target as Node)) {
    open.value = false
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<template>
  <div v-if="currentUser" ref="menuRef" class="relative">
    <button
      type="button"
      class="flex items-center gap-2 text-sm font-medium text-bueno-800 hover:text-bueno-600 transition"
      @click="open = !open"
    >
      <span class="w-8 h-8 rounded-full bg-bueno-200 flex items-center justify-center text-bueno-800 font-bold uppercase">
        {{ currentUser.name.charAt(0) }}
      </span>
      <span class="hidden sm:inline">{{ currentUser.name }}</span>
    </button>

    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="open"
        class="absolute right-0 mt-2 w-48 rounded-xl bg-white shadow-lg ring-1 ring-bueno-100 py-1 z-50"
      >
        <div class="px-4 py-2 border-b border-gray-100">
          <p class="text-xs text-gray-500">Connecté en tant que</p>
          <p class="text-sm font-medium text-gray-800 truncate">{{ currentUser.email }}</p>
          <span
            v-if="currentUser.role === 'ADMIN'"
            class="inline-block mt-1 text-xs bg-bueno-100 text-bueno-700 font-semibold px-2 py-0.5 rounded-full"
          >
            Admin
          </span>
        </div>

        <NuxtLink
          v-if="currentUser.role === 'ADMIN'"
          to="/admin"
          class="block px-4 py-2 text-sm text-gray-700 hover:bg-bueno-50 transition"
          @click="open = false"
        >
          Tableau de bord admin
        </NuxtLink>

        <NuxtLink
          to="/dashboard"
          class="block px-4 py-2 text-sm text-gray-700 hover:bg-bueno-50 transition"
          @click="open = false"
        >
          Mon tableau de bord
        </NuxtLink>

        <button
          type="button"
          :disabled="isLoading"
          class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition disabled:opacity-50"
          @click="logout"
        >
          Se déconnecter
        </button>
      </div>
    </Transition>
  </div>
</template>
