<template>
  <div class="min-h-screen flex items-center justify-center">
    <div class="text-center">
      <h1 class="text-6xl font-bold text-[#f32b2b] mb-4">404</h1>
      <p class="text-2xl text-gray-600 mb-8">{{ t('Page Not Found') }}</p>
      <router-link 
        :to="localizedPath('/')"
        class="btn-primary px-6 py-3"
      >
        {{ t('Back to Home') }}
      </router-link>
      <div class="mt-6"><LanguageSelect /></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { t, localizedPath } from '@/i18n'
import LanguageSelect from '@/components/layout/LanguageSelect.vue'
</script>
