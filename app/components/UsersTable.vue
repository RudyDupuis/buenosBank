<script setup lang="ts">
import type { AdminUser } from '~/types'

const props = defineProps<{
  users: AdminUser[]
  isLoading?: boolean
}>()

const emit = defineEmits<{
  viewTransactions: [user: AdminUser]
  editBalance: [user: AdminUser]
  deleteUser: [user: AdminUser]
}>()

const search = ref('')
const sortKey = ref<'name' | 'balance' | 'email'>('name')
const sortDir = ref<'asc' | 'desc'>('asc')

function toggleSort(key: typeof sortKey.value) {
  if (sortKey.value === key) {
    sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  } else {
    sortKey.value = key
    sortDir.value = 'asc'
  }
}

const filteredUsers = computed(() => {
  const q = search.value.toLowerCase()
  return [...props.users]
    .filter((u) => !q || u.email.toLowerCase().includes(q) || u.name.toLowerCase().includes(q))
    .sort((a, b) => {
      const av = a[sortKey.value]
      const bv = b[sortKey.value]
      const cmp = typeof av === 'number' ? av - (bv as number) : String(av).localeCompare(String(bv))
      return sortDir.value === 'asc' ? cmp : -cmp
    })
})

function sortIcon(key: typeof sortKey.value) {
  if (sortKey.value !== key) return '↕'
  return sortDir.value === 'asc' ? '↑' : '↓'
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-center gap-3">
      <input
        v-model="search"
        type="text"
        placeholder="Rechercher par email ou nom…"
        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-bueno-400 focus:border-transparent outline-none transition"
      />
      <span class="text-sm text-gray-500">{{ filteredUsers.length }} utilisateur(s)</span>
    </div>

    <div v-if="isLoading" class="flex justify-center py-10">
      <div class="animate-spin rounded-full h-8 w-8 border-4 border-bueno-400 border-t-transparent" />
    </div>

    <div v-else class="overflow-x-auto rounded-xl border border-gray-200">
      <table class="w-full text-sm">
        <thead class="bg-gray-50">
          <tr class="text-left text-gray-600">
            <th class="px-4 py-3 font-medium cursor-pointer hover:text-bueno-700" @click="toggleSort('email')">
              Email {{ sortIcon('email') }}
            </th>
            <th class="px-4 py-3 font-medium cursor-pointer hover:text-bueno-700" @click="toggleSort('name')">
              Nom {{ sortIcon('name') }}
            </th>
            <th class="px-4 py-3 font-medium">Rôle</th>
            <th class="px-4 py-3 font-medium cursor-pointer hover:text-bueno-700 text-right" @click="toggleSort('balance')">
              Solde {{ sortIcon('balance') }}
            </th>
            <th class="px-4 py-3 font-medium text-right">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100">
          <tr v-if="filteredUsers.length === 0">
            <td colspan="5" class="px-4 py-8 text-center text-gray-500">Aucun utilisateur trouvé</td>
          </tr>
          <tr v-for="user in filteredUsers" :key="user.id" class="hover:bg-bueno-50 transition">
            <td class="px-4 py-3 text-gray-700 truncate max-w-[200px]">{{ user.email }}</td>
            <td class="px-4 py-3 font-medium text-bueno-900">{{ user.name }}</td>
            <td class="px-4 py-3">
              <span
                :class="[
                  'text-xs font-semibold px-2 py-0.5 rounded-full',
                  user.role === 'ADMIN' ? 'bg-bueno-100 text-bueno-700' : 'bg-gray-100 text-gray-600',
                ]"
              >
                {{ user.role }}
              </span>
            </td>
            <td class="px-4 py-3 text-right font-bold text-bueno-700">{{ user.balance }} BD</td>
            <td class="px-4 py-3 text-right">
              <div class="flex items-center justify-end gap-2">
                <button
                  type="button"
                  class="text-xs px-3 py-1 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg transition font-medium"
                  @click="emit('viewTransactions', user)"
                >
                  Transactions
                </button>
                <button
                  type="button"
                  class="text-xs px-3 py-1 bg-bueno-50 text-bueno-700 hover:bg-bueno-100 rounded-lg transition font-medium"
                  @click="emit('editBalance', user)"
                >
                  Solde
                </button>
                <button
                  type="button"
                  class="text-xs px-3 py-1 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition font-medium"
                  @click="emit('deleteUser', user)"
                >
                  Supprimer
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
