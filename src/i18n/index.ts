import { computed, ref, watch } from 'vue'
import { getSeoPage, type Locale } from '@/seo/pages'
import zhCN from './zh-CN'

const storageKey = 'tubesavely-locale'
const messages: Readonly<Partial<Record<string, string>>> = zhCN

function getInitialLocale(): Locale {
  try {
    const saved = globalThis.localStorage?.getItem(storageKey)
    if (saved === 'en' || saved === 'zh-CN') return saved
  } catch {
    // The selector still works when the browser blocks storage.
  }

  const preferred = globalThis.navigator?.languages.find(language => /^(en|zh)(-|$)/i.test(language))
  return preferred && /^zh(-|$)/i.test(preferred) ? 'zh-CN' : 'en'
}

const preferredLocale = ref<Locale>(getInitialLocale())
export const routeLocale = ref<Locale>()

export const locale = computed({
  get: () => routeLocale.value ?? preferredLocale.value,
  set: (value: Locale) => { preferredLocale.value = value },
})

export function localizedPath(path: string) {
  return getSeoPage(path)?.alternates[locale.value] ?? path
}

watch(preferredLocale, value => {
  try {
    globalThis.localStorage?.setItem(storageKey, value)
  } catch {
    // Keep using the current language for this session.
  }
})

export function t(source: string | null | undefined, ...values: (string | number)[]): string {
  if (source == null) return ''

  const message = locale.value === 'zh-CN' && Object.prototype.hasOwnProperty.call(messages, source)
    ? messages[source] ?? source
    : source

  return values.length ? message.replace(/\{(\d+)\}/g, (placeholder, index) => String(values[index] ?? placeholder)) : message
}
