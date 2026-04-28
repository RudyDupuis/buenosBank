<script setup lang="ts">
import type { AdminUser } from '~/types'

const props = defineProps<{
  user: AdminUser
}>()

const emit = defineEmits<{
  close: []
  updated: []
}>()

const { updateUserBalance } = useAdmin()

const amount = ref<number>(0)
const reason = ref('')
const isLoading = ref(false)
const errorMsg = ref<string | null>(null)
const successMsg = ref<string | null>(null)

async function submit() {
  if (!amount.value || amount.value === 0) {
    errorMsg.value = 'Please enter a non-zero amount'
    return
  }
  errorMsg.value = null
  isLoading.value = true
  try {
    await updateUserBalance(props.user.id, amount.value, reason.value || undefined)
    successMsg.value = 'Balance updated successfully'
    setTimeout(() => emit('updated'), 1000)
  } catch {
    errorMsg.value = 'Failed to update balance'
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-md">
      <div class="flex items-center justify-between p-6 border-b border-gray-100">
        <h3 class="text-lg font-semibold text-bueno-900">Modifier le solde</h3>
        <button type="button" class="text-gray-400 hover:text-gray-600" @click="emit('close')">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="p-6 space-y-4">
        <div class="bg-bueno-50 rounded-xl p-4">
          <p class="text-sm text-gray-600">Utilisateur</p>
          <p class="font-semibold text-bueno-900">{{ user.name }}</p>
          <p class="text-sm text-gray-500">{{ user.email }}</p>
          <p class="mt-2 text-2xl font-bold text-bueno-700">{{ user.balance }} <span class="text-base font-medium text-bueno-400">BD</span></p>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Montant</label>
          <p class="text-xs text-gray-400 mb-2">Positif pour ajouter, négatif pour retirer</p>
          <input
            v-model.number="amount"
            type="number"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bueno-400 focus:border-transparent outline-none transition"
            placeholder="ex: 10 ou -5"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Raison (optionnel)</label>
          <input
            v-model="reason"
            type="text"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-bueno-400 focus:border-transparent outline-none transition"
            placeholder="ex: Récompense de la semaine"
          />
        </div>

        <div v-if="errorMsg" class="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">
          {{ errorMsg }}
        </div>
        <div v-if="successMsg" class="text-sm text-green-600 bg-green-50 rounded-lg px-4 py-2">
          {{ successMsg }}
        </div>
      </div>

      <div class="p-6 border-t border-gray-100 flex gap-3">
        <button
          type="button"
          class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
          @click="emit('close')"
        >
          Annuler
        </button>
        <button
          type="button"
          :disabled="isLoading"
          class="flex-1 px-4 py-2 bg-bueno-600 hover:bg-bueno-700 disabled:opacity-50 text-white font-semibold rounded-lg text-sm transition"
          @click="submit"
        >
          <span v-if="isLoading">Mise à jour…</span>
          <span v-else>Confirmer</span>
        </button>
      </div>
    </div>
  </div>
</template>
