<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

const { currentUser } = useAuth()
</script>

<template>
  <div>
    <div v-if="currentUser" class="space-y-6">
      <div class="bg-white rounded-2xl shadow-sm p-6 border border-bueno-100">
        <h1 class="text-2xl font-bold text-bueno-900">
          Bonjour, {{ currentUser.name }} 👋
        </h1>
        <p class="mt-1 text-bueno-600 text-sm">Bienvenue sur votre tableau de bord BuenoBanque</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm p-6 border border-bueno-100 flex items-center gap-6">
        <div class="w-16 h-16 rounded-full bg-bueno-100 flex items-center justify-center text-4xl">
          🍫
        </div>
        <div>
          <p class="text-sm text-gray-500 font-medium uppercase tracking-wide">Solde</p>
          <p class="text-4xl font-bold text-bueno-800">
            {{ currentUser.balance }}
            <span class="text-lg font-medium text-bueno-500">BD</span>
          </p>
          <p class="text-xs text-gray-400 mt-1">BuenosDollar disponibles</p>
        </div>
      </div>

      <div class="bg-bueno-600 rounded-2xl shadow-sm p-6 text-white">
        <h2 class="text-lg font-semibold mb-1">Vous venez de manger un Bueno ?</h2>
        <p class="text-bueno-100 text-sm mb-4">Enregistrez votre consommation et débitez 1 BuenosDollar.</p>
        <p class="text-bueno-200 text-xs italic">Cette fonctionnalité sera disponible en Phase 3.</p>
      </div>
    </div>

    <div v-else class="flex items-center justify-center py-20">
      <div class="animate-spin rounded-full h-10 w-10 border-4 border-bueno-400 border-t-transparent" />
    </div>
  </div>
</template>
