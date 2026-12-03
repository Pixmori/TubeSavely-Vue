import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const dist = path.join(root, 'dist')
const template = await readFile(path.join(dist, 'index.html'), 'utf8')

const pages = [
  {
    slug: 'youtube-video-downloader',
    title: 'YouTube Video Downloader - Free Online | TubeSavely',
    description: 'Download supported YouTube videos for free with TubeSavely. Sign in, paste a public video link, and choose an available format.',
    heading: 'YouTube Video Downloader',
    intro: 'Save videos from publicly accessible YouTube links with TubeSavely. Paste a video URL, review the formats returned by the source, and choose an available option for offline viewing.',
    steps: [
      ['Copy a YouTube link', 'Copy the URL of a YouTube video that you are allowed to save.'],
      ['Sign in and paste it', 'Open TubeSavely, sign in to your account, and paste the link into the downloader.'],
      ['Choose an available format', 'Review the returned formats and select an option to download.']
    ],
    faqs: [
      ['Is TubeSavely free to use?', 'Yes. Video parsing and downloads are free. You need to sign in before using the parsing and download features.'],
      ['Can I choose video quality?', 'TubeSavely displays the formats and quality options returned for the submitted video. Available options vary by video.'],
      ['Can I download private or restricted videos?', 'Private, age-restricted, region-restricted, or otherwise inaccessible videos may not be available. Only use content you are authorized to access and save.'],
      ['Why might a YouTube link fail?', 'The video may be unavailable, restricted, or temporarily inaccessible, or the source platform may have changed its delivery methods.']
    ]
  },
  {
    slug: 'tiktok-video-downloader',
    title: 'TikTok Video Downloader - Free Online | TubeSavely',
    description: 'Download supported TikTok videos for free with TubeSavely. Paste a public video link, review available formats, and save your video.',
    heading: 'TikTok Video Downloader',
    intro: 'Use TubeSavely to parse supported, publicly accessible TikTok video links and review the available download formats. Paste a link to get started with a simple browser-based workflow.',
    steps: [
      ['Copy a TikTok video link', 'Use the share option on a video you are permitted to download and copy its link.'],
      ['Sign in and submit the link', 'Open TubeSavely, sign in, and paste the TikTok URL into the input field.'],
      ['Review and download', 'Choose from the formats returned for that video and start your download.']
    ],
    faqs: [
      ['Is the TikTok downloader free?', 'Yes. TubeSavely provides video parsing and downloads for free. Sign-in is required to use these features.'],
      ['Does it work with every TikTok video?', 'Private, removed, region-restricted, or otherwise inaccessible videos may not be available. Platform changes can also affect extraction.'],
      ['Does TubeSavely remove the TikTok watermark?', 'TubeSavely does not promise watermark removal. The result depends on the media formats provided by the source.'],
      ['Can I download someone else’s TikTok video?', 'Only download videos when you have permission or another lawful basis to do so. Respect the creator’s rights and TikTok’s terms.']
    ]
  },
  {
    slug: 'instagram-video-downloader',
    title: 'Instagram Reels Video Downloader - Free | TubeSavely',
    description: 'Download supported public Instagram Reels and videos for free with TubeSavely. Sign in and choose an available download format.',
    heading: 'Instagram Reels and Video Downloader',
    intro: 'Save supported, publicly accessible Instagram video and Reel links with TubeSavely. Submit a link, review the media information returned by the source, and choose an available download option.',
    steps: [
      ['Copy an Instagram link', 'Copy the link to a public Reel or video that you have permission to save.'],
      ['Sign in to TubeSavely', 'Open the downloader, sign in, and paste the Instagram link.'],
      ['Select an available download', 'Review the returned media and choose an available format to save.']
    ],
    faqs: [
      ['Can I download Instagram Reels?', 'Supported, publicly accessible Reel links may be parsed. Availability depends on the post and Instagram access restrictions.'],
      ['Can I download videos from a private account?', 'Private or login-restricted content is not guaranteed to work. TubeSavely does not bypass account privacy settings.'],
      ['Is the Instagram downloader free?', 'Yes. Parsing and downloading are free, but you must sign in before using these features.'],
      ['Why is an Instagram link unavailable?', 'The post may be private, deleted, region-restricted, or temporarily inaccessible, or Instagram may have changed its delivery behavior.']
    ]
  }
]

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
})[character])

const upsertMeta = (html, selector, tag) => {
  const pattern = new RegExp('<meta\\s+[^>]*' + selector + '[^>]*>', 'i')
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', '  ' + tag + '\n  </head>')
}

for (const page of pages) {
  const canonical = 'https://tubesavely.com/' + page.slug
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + escapeHtml(page.title) + '</title>')
  html = upsertMeta(html, "name=[\"\']description[\"\']", '<meta name="description" content="' + escapeHtml(page.description) + '" />')
  html = upsertMeta(html, "property=[\"\']og:title[\"\']", '<meta property="og:title" content="' + escapeHtml(page.title) + '" />')
  html = upsertMeta(html, "property=[\"\']og:description[\"\']", '<meta property="og:description" content="' + escapeHtml(page.description) + '" />')
  html = upsertMeta(html, "name=[\"\']twitter:card[\"\']", '<meta name="twitter:card" content="summary" />')
  html = upsertMeta(html, "name=[\"\']twitter:title[\"\']", '<meta name="twitter:title" content="' + escapeHtml(page.title) + '" />')
  html = upsertMeta(html, "name=[\"\']twitter:description[\"\']", '<meta name="twitter:description" content="' + escapeHtml(page.description) + '" />')
  html = html.replace(/<link\s+rel=["']canonical["'][^>]*>/i, '<link rel="canonical" href="' + canonical + '" />')

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer }
    }))
  }
  html = html.replace('</head>', '  <script type="application/ld+json">' + JSON.stringify(schema).replace(/</g, '\\u003c') + '</script>\n  </head>')

  const staticContent = [
    '<main>',
    '<section><p>Free online video downloader</p><h1>' + escapeHtml(page.heading) + '</h1><p>' + escapeHtml(page.intro) + '</p><p><a href="/">Open TubeSavely</a> · <a href="/platforms">View supported platforms</a></p><p>Free to use. Sign in is required before parsing and downloading.</p></section>',
    '<section><h2>How to download</h2><ol>' + page.steps.map(([title, description]) => '<li><h3>' + escapeHtml(title) + '</h3><p>' + escapeHtml(description) + '</p></li>').join('') + '</ol></section>',
    '<section><h2>Frequently asked questions</h2>' + page.faqs.map(([question, answer]) => '<article><h3>' + escapeHtml(question) + '</h3><p>' + escapeHtml(answer) + '</p></article>').join('') + '</section>',
    '<section><h2>Use TubeSavely responsibly</h2><p>Only download content when you have the right to do so. Respect creators’ rights and each platform’s terms. Availability depends on the source platform, privacy settings, region, and access restrictions.</p></section>',
    '</main>'
  ].join('')

  html = html.replace('<div id="app"></div>', '<div id="app">' + staticContent + '</div>')
  const outputDirectory = path.join(dist, page.slug)
  await mkdir(outputDirectory, { recursive: true })
  await writeFile(path.join(outputDirectory, 'index.html'), html, 'utf8')
  process.stdout.write('Prerendered /' + page.slug + '\n')
}
