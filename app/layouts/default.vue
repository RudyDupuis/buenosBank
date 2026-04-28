<template>
  <div class="min-h-screen bg-bueno-50">
    <header class="bg-white shadow-sm border-b border-bueno-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <NuxtLink to="/dashboard" class="flex items-center gap-2">
            <span class="text-2xl">🍫</span>
            <span class="text-xl font-bold text-bueno-800">BuenoBanque</span>
          </NuxtLink>
          <UserMenu />
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <slot />
    </main>
  </div>
</template>
