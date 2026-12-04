<template>
  <RouterLink
    v-if="alternate"
    :to="{ path: alternate, query: route.query, hash: route.hash }"
    :lang="alternateLocale"
    :hreflang="alternateLocale"
    class="rounded-md border border-gray-200 bg-white/80 px-2 py-1 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
    @click="locale = alternateLocale"
  >
    {{ alternateLocale === 'en' ? 'English' : '简体中文' }}
  </RouterLink>
  <select
    v-else
    v-model="locale"
    :aria-label="t('Language')"
    class="rounded-md border border-gray-200 bg-white/80 px-2 py-1 text-sm text-gray-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200"
  >
    <option value="en" lang="en">English</option>
    <option value="zh-CN" lang="zh-CN">简体中文</option>
  </select>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { locale, t } from '@/i18n'
import { getSeoPage } from '@/seo/pages'

const route = useRoute()
const alternateLocale = computed(() => locale.value === 'en' ? 'zh-CN' : 'en')
const alternate = computed(() => getSeoPage(route.path)?.alternates[alternateLocale.value])
</script>
