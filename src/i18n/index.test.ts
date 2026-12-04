import { afterEach, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.resetModules()
})

it('uses the browser language and persists a manual switch', async () => {
  const setItem = vi.fn()
  vi.stubGlobal('localStorage', { getItem: () => null, setItem })
  vi.stubGlobal('navigator', { languages: ['fr-FR', 'zh-TW', 'en-US'] })

  const { locale, t } = await import('./index')
  expect(locale.value).toBe('zh-CN')
  expect(t('Download {0}', '1080p')).toBe('下载 1080p')
  expect(t('Untranslated server response')).toBe('Untranslated server response')

  locale.value = 'en'
  await nextTick()
  expect(t('Download {0}', '1080p')).toBe('Download 1080p')
  expect(setItem).toHaveBeenCalledWith('tubesavely-locale', 'en')
})

it('prioritizes a saved language over the browser language', async () => {
  vi.stubGlobal('localStorage', { getItem: () => 'zh-CN' })
  vi.stubGlobal('navigator', { languages: ['en-US'] })

  const { locale, t } = await import('./index')
  expect(locale.value).toBe('zh-CN')
  expect(t('Log out')).toBe('Log out')
})
