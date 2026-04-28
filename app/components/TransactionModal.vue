<script setup lang="ts">
import type { AdminUser, Transaction } from '~/types'

const props = defineProps<{
  user: AdminUser
}>()

const emit = defineEmits<{
  close: []
}>()

const { getUserTransactions, isLoading } = useAdmin()

const transactions = ref<Transaction[]>([])
const errorMsg = ref<string | null>(null)

onMounted(async () => {
  try {
    transactions.value = await getUserTransactions(props.user.id)
  } catch {
    errorMsg.value = 'Impossible de charger les transactions'
  }
})

function typeLabel(type: string) {
  switch (type) {
    case 'CONSUME': return 'Consommation'
    case 'CREDIT': return 'Crédit admin'
    case 'DEBIT': return 'Débit admin'
    default: return type
  }
}

function typeClass(type: string) {
  switch (type) {
    case 'CONSUME': return 'bg-orange-100 text-orange-700'
    case 'CREDIT': return 'bg-green-100 text-green-700'
    case 'DEBIT': return 'bg-red-100 text-red-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
}
</script>

<template>
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
    <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[80vh] flex flex-col">
      <div class="flex items-center justify-between p-6 border-b border-gray-100">
        <div>
          <h3 class="text-lg font-semibold text-bueno-900">Transactions</h3>
          <p class="text-sm text-gray-500">{{ user.name }} ({{ user.email }})</p>
        </div>
        <button type="button" class="text-gray-400 hover:text-gray-600" @click="emit('close')">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="flex-1 overflow-y-auto p-6">
        <div v-if="isLoading" class="flex justify-center py-10">
          <div class="animate-spin rounded-full h-8 w-8 border-4 border-bueno-400 border-t-transparent" />
        </div>

        <div v-else-if="errorMsg" class="text-sm text-red-600 bg-red-50 rounded-lg px-4 py-2">
          {{ errorMsg }}
        </div>

        <div v-else-if="transactions.length === 0" class="text-center text-gray-500 py-10">
          Aucune transaction
        </div>

        <table v-else class="w-full text-sm">
          <thead>
            <tr class="text-left text-gray-500 border-b border-gray-100">
              <th class="pb-3 font-medium">Date</th>
              <th class="pb-3 font-medium">Type</th>
              <th class="pb-3 font-medium text-right">Montant</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr v-for="tx in transactions" :key="tx.id" class="py-2">
              <td class="py-2 text-gray-500 text-xs">{{ formatDate(tx.createdAt) }}</td>
              <td class="py-2">
                <span :class="['text-xs font-medium px-2 py-0.5 rounded-full', typeClass(tx.type)]">
                  {{ typeLabel(tx.type) }}
                </span>
              </td>
              <td class="py-2 text-right font-semibold" :class="tx.amount > 0 ? 'text-green-600' : 'text-red-600'">
                {{ tx.amount > 0 ? '+' : '' }}{{ tx.amount }} BD
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="p-4 border-t border-gray-100">
        <button
          type="button"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
          @click="emit('close')"
        >
          Fermer
        </button>
      </div>
    </div>
  </div>
</template>
