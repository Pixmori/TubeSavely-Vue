import { expect, it } from 'vitest'
import { seoTags } from './head'
import { getIndexAlternates, getSeoPage, seoPages, siteOrigin } from './pages'

it('keeps every public URL paired with the corresponding locale and canonical', () => {
  for (const page of seoPages) {
    const tags = seoTags(page)
    const canonical = tags.find(tag => tag.attributes?.rel === 'canonical')
    expect(canonical?.attributes?.href).toBe(new URL(page.path, siteOrigin).href)

    for (const [language, path] of Object.entries(page.alternates)) {
      const alternate = getSeoPage(path)
      expect(alternate?.locale).toBe(language)
      expect(alternate?.alternates[page.locale]).toBe(page.path)
      const tag = tags.find(tag => tag.attributes?.hreflang === language)
      if (getIndexAlternates(page)[language as 'en' | 'zh-CN']) {
        expect(tag?.attributes?.href).toBe(new URL(path, siteOrigin).href)
      } else {
        expect(tag).toBeUndefined()
      }
    }
  }
})

it('retains the published Chinese YouTube slug and emits Chinese FAQ data', () => {
  const en = getSeoPage('/youtube-video-downloader')
  expect(en?.alternates['zh-CN']).toBe('/youtube-shipin-xiazai')

  const zh = getSeoPage('/youtube-shipin-xiazai')
  const faq = seoTags(zh).find(tag => tag.name === 'script')
  expect(JSON.parse(faq?.text ?? '{}').mainEntity[0].name).toContain('免费')
})

it('excludes account and unknown URLs from the public metadata', () => {
  expect(getSeoPage('/login')).toBeUndefined()
  expect(getSeoPage('/unknown')).toBeUndefined()
  expect(seoTags().find(tag => tag.attributes?.name === 'robots')?.attributes?.content)
    .toBe('noindex, follow')
  expect(seoTags().some(tag => tag.attributes?.rel === 'canonical')).toBe(false)
})

it('keeps browse-only Chinese guides reachable without advertising them for indexing', () => {
  const en = getSeoPage('/tiktok-video-download-no-watermark')!
  const zh = getSeoPage(en.alternates['zh-CN'])!
  expect(zh.alternates.en).toBe(en.path)
  expect(seoTags(zh).find(tag => tag.attributes?.name === 'robots')?.attributes?.content)
    .toBe('noindex, follow')
  expect(seoTags(en).some(tag => tag.attributes?.hreflang)).toBe(false)
  expect(seoTags(zh).some(tag => tag.attributes?.hreflang)).toBe(false)
})

it('emits WebApplication schema on home and BreadcrumbList on landing pages', () => {
  const home = getSeoPage('/')!
  const homeSchema = seoTags(home).find(tag => tag.name === 'script')
  expect(homeSchema).toBeDefined()
  const graph = JSON.parse(homeSchema!.text!)['@graph']
  expect(graph.some((node: { '@type': string }) => node['@type'] === 'WebSite')).toBe(true)
  expect(graph.some((node: { '@type': string }) => node['@type'] === 'WebApplication')).toBe(true)

  const landing = getSeoPage('/video-downloader-no-watermark')!
  const scripts = seoTags(landing).filter(tag => tag.name === 'script').map(tag => JSON.parse(tag.text!))
  expect(scripts.some(schema => schema['@type'] === 'FAQPage')).toBe(true)
  expect(scripts.some(schema => schema['@type'] === 'BreadcrumbList')).toBe(true)
})
