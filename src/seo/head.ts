import { landingPages } from '@/seo/landing'
import { getIndexAlternates, siteOrigin, type SeoPage } from '@/seo/pages'

export type SeoTag = {
  name: 'title' | 'meta' | 'link' | 'script'
  attributes?: Record<string, string>
  text?: string
}

export function seoTags(page?: SeoPage): SeoTag[] {
  const title = page?.title ?? 'TubeSavely'
  const tags: SeoTag[] = [
    { name: 'title', text: title },
    { name: 'meta', attributes: { name: 'robots', content: page && page.indexable !== false ? 'index, follow' : 'noindex, follow' } },
  ]
  if (!page) return tags

  const url = new URL(page.path, siteOrigin).href
  tags.push(
    { name: 'meta', attributes: { name: 'description', content: page.description } },
    { name: 'meta', attributes: { property: 'og:title', content: title } },
    { name: 'meta', attributes: { property: 'og:description', content: page.description } },
    { name: 'meta', attributes: { property: 'og:type', content: 'website' } },
    { name: 'meta', attributes: { property: 'og:url', content: url } },
    { name: 'meta', attributes: { property: 'og:locale', content: page.locale === 'zh-CN' ? 'zh_CN' : 'en_US' } },
    { name: 'meta', attributes: { name: 'twitter:card', content: 'summary' } },
    { name: 'meta', attributes: { name: 'twitter:title', content: title } },
    { name: 'meta', attributes: { name: 'twitter:description', content: page.description } },
    { name: 'link', attributes: { rel: 'canonical', href: url } },
  )

  for (const [locale, path] of Object.entries(getIndexAlternates(page))) {
    tags.push({ name: 'link', attributes: {
      rel: 'alternate',
      hreflang: locale,
      href: new URL(path, siteOrigin).href,
    } })
  }

  if (page.platform) {
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: landingPages[page.platform].faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(faqSchema) })

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(page.locale === 'zh-CN' ? '/zh-CN' : '/', siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: page.locale === 'zh-CN' ? '支持的平台' : 'Supported Platforms', item: new URL(page.locale === 'zh-CN' ? '/zh-CN/platforms' : '/platforms', siteOrigin).href },
        { '@type': 'ListItem', position: 3, name: landingPages[page.platform].heading, item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
  } else if (page.name === 'home') {
    const appSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: 'TubeSavely',
          url: siteOrigin,
          inLanguage: page.locale,
        },
        {
          '@type': 'WebApplication',
          name: 'TubeSavely',
          url,
          applicationCategory: 'MultimediaApplication',
          operatingSystem: 'Any',
          description: page.description,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(appSchema) })
  } else if (page.name === 'platforms') {
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'TubeSavely', item: new URL(page.locale === 'zh-CN' ? '/zh-CN' : '/', siteOrigin).href },
        { '@type': 'ListItem', position: 2, name: page.locale === 'zh-CN' ? '支持的平台' : 'Supported Platforms', item: url },
      ],
    }
    tags.push({ name: 'script', attributes: { type: 'application/ld+json' }, text: JSON.stringify(breadcrumbSchema) })
  }
  return tags
}
