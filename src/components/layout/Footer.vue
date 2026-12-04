<template>
  <footer class="absolute bottom-0 left-0 right-0 py-4 text-center text-sm text-gray-500 dark:text-gray-400">
    <p>&copy; {{ currentYear }} {{ t('TubeSavely. All rights reserved.') }}</p>
    <nav class="mt-2 flex justify-center gap-4" :aria-label="t('Legal links')">
      <router-link :to="localizedPath('/terms')" class="hover:text-[#f32b2b] transition-colors">{{ t('Terms') }}</router-link>
      <router-link :to="localizedPath('/privacy')" class="hover:text-[#f32b2b] transition-colors">{{ t('Privacy') }}</router-link>
      <router-link :to="localizedPath('/data-deletion')" class="hover:text-[#f32b2b] transition-colors">{{ t('Data Deletion') }}</router-link>
      <a href="https://github.com/Cosymentx" target="_blank" rel="noopener noreferrer" class="hover:text-[#f32b2b] transition-colors">{{ t('Ecosystem') }}</a>
    </nav>
  </footer>
</template>

<script setup lang="ts">
import { t, localizedPath } from '@/i18n'
const currentYear = new Date().getFullYear()
</script>
