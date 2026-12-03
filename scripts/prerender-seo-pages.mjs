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
  },
  {
    slug: 'download-youtube-video',
    title: 'Download YouTube Video - Free Online MP4 Downloader | TubeSavely',
    description: 'Download YouTube videos for free with TubeSavely. Paste a public YouTube link, sign in, and choose an available MP4 format — no software to install.',
    heading: 'Download YouTube Video',
    intro: 'Download a YouTube video in minutes: paste the link of a video you are allowed to save, sign in, and pick an MP4 format in the quality you want. TubeSavely runs entirely in your browser — nothing to install.',
    steps: [
      ['Paste the YouTube link', 'Copy the URL from a YouTube video you are allowed to save and paste it into TubeSavely.'],
      ['Sign in and choose MP4', 'Sign in, submit the link, and pick an MP4 format from the options returned for that video.'],
      ['Save it — no software needed', 'Start the download right in your browser. There is nothing to install and no desktop app to set up.']
    ],
    faqs: [
      ['Is it free to download a YouTube video?', 'Yes. TubeSavely does not charge for parsing or downloading. Sign in is required before you can parse a link or start a download.'],
      ['Can I download a YouTube video as MP4?', 'TubeSavely shows the formats returned for your link. MP4 is commonly available; the exact options depend on the video and the formats the source provides.'],
      ['Can I choose HD quality?', 'When the source returns HD formats for a video, they appear in the format list and you can pick one. Not every video offers HD.'],
      ['Do I need to install any software?', 'No. TubeSavely runs in your browser. Paste a link, sign in, and download — there is no desktop app to install.'],
      ['What should I do if a YouTube link fails?', 'Check that the link is public and the video is still available. Private, age-restricted, region-restricted, or removed videos may not work, and the source platform sometimes changes how it delivers videos.']
    ],
    relatedLinks: [['YouTube Video Downloader', '/youtube-video-downloader']]
  },
  {
    slug: 'tiktok-no-watermark',
    title: 'TikTok No Watermark Downloader - Free Online | TubeSavely',
    description: 'Download TikTok videos and check the formats available with TubeSavely. Paste a public TikTok link, sign in, and review the formats returned — watermark-free results depend on the source formats.',
    heading: 'TikTok No Watermark Downloader',
    intro: 'Looking for a TikTok video without the watermark? Paste a public TikTok link into TubeSavely, sign in, and review the formats the source returns. Whether a watermark-free version is available depends on the formats provided by the source — TubeSavely does not guarantee watermark removal.',
    steps: [
      ['Copy the TikTok link', 'Use the share option on a public TikTok video you are allowed to save and copy its link.'],
      ['Sign in and submit it', 'Open TubeSavely, sign in, and paste the TikTok URL into the downloader.'],
      ['Review the formats first', 'Look at the formats returned for the video. If a watermark-free version is among them, choose it; if it is not, you will see what is available.']
    ],
    faqs: [
      ['Does TubeSavely guarantee a TikTok video without a watermark?', 'No. TubeSavely does not promise watermark removal. Whether a watermark-free version is available depends on the media formats provided by the source — check the formats returned for your link before downloading.'],
      ['How can I tell if a watermark-free version is available?', 'Submit the link and review the format list. If the source provides a version without a watermark, it appears there; if it does not, only the watermarked formats will be listed.'],
      ['Is the TikTok downloader free?', 'Yes. Parsing and downloading are free. You need to sign in before using these features.'],
      ['Does it work with every TikTok video?', 'No. Private, removed, region-restricted, or otherwise inaccessible videos may not be available, and platform changes can affect extraction.'],
      ['Can I download someone else’s TikTok video?', 'Only download videos when you have permission or another lawful basis to do so. Respect the creator’s rights and TikTok’s terms.']
    ],
    relatedLinks: [['TikTok Video Downloader', '/tiktok-video-downloader']]
  },
  {
    slug: 'youtube-shipin-xiazai',
    lang: 'zh-CN',
    title: 'YouTube视频下载 - 免费在线下载 | TubeSavely',
    description: '免费在线下载 YouTube 视频，粘贴公开视频链接，登录后选择可用格式保存。无需安装软件，支持 MP4。',
    heading: 'YouTube视频下载',
    intro: '免费在线下载 YouTube 视频：粘贴公开视频链接，登录 TubeSavely 账号，选择可用格式保存。无需安装任何软件，在浏览器里就能完成，支持 MP4。',
    eyebrow: '免费在线视频下载',
    ctaPrimary: '打开 TubeSavely',
    ctaSecondary: '查看支持的平台',
    signInNote: '免费使用。解析和下载前需要登录。',
    stepsHeading: '如何下载',
    faqHeading: '常见问题',
    responsibilityTitle: '请合理使用 TubeSavely',
    responsibilityText: '仅在你有权保存内容时下载，并遵守创作者的权利和各平台的使用条款。可用性取决于来源平台、隐私设置、地区和访问限制。',
    relatedLabel: '相关指南',
    steps: [
      ['复制 YouTube 视频链接', '复制你有权保存的 YouTube 视频链接。'],
      ['登录并粘贴链接', '打开 TubeSavely，登录账号，把链接粘贴到下载框里。'],
      ['选择格式并保存', '查看返回的格式列表，选择 MP4 和想要的画质，开始下载。']
    ],
    faqs: [
      ['YouTube视频下载是免费的吗？', '是的，TubeSavely 的解析和下载都是免费的。解析链接和开始下载前需要登录账号。'],
      ['怎么下载 YouTube 视频？', '复制公开视频链接，在 TubeSavely 登录后粘贴提交，查看返回的格式列表，选择 MP4 格式保存即可。'],
      ['能选画质和 MP4 格式吗？', '可以。TubeSavely 会显示来源为该视频提供的格式和画质选项，MP4 通常都有；具体可选画质取决于视频和来源提供的格式。'],
      ['需要安装软件吗？', '不需要。TubeSavely 直接在浏览器里运行，粘贴链接、登录、下载即可，不用装桌面软件。'],
      ['链接下载失败怎么办？', '先确认链接是公开的、视频仍然可以观看。私有、年龄限制、地区限制或已删除的视频可能无法下载；来源平台的播放方式偶尔也会变化。']
    ],
    relatedLinks: [['YouTube Video Downloader', '/youtube-video-downloader']]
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
  // Per-page labels. Defaults reproduce the original English static copy,
  // so the three existing pages render byte-identical output.
  const lang = page.lang ?? 'en'
  const eyebrow = page.eyebrow ?? 'Free online video downloader'
  const ctaPrimary = page.ctaPrimary ?? 'Open TubeSavely'
  const ctaSecondary = page.ctaSecondary ?? 'View supported platforms'
  const signInNote = page.signInNote ?? 'Free to use. Sign in is required before parsing and downloading.'
  const stepsHeading = page.stepsHeading ?? 'How to download'
  const faqHeading = page.faqHeading ?? 'Frequently asked questions'
  const responsibilityTitle = page.responsibilityTitle ?? 'Use TubeSavely responsibly'
  const responsibilityText = page.responsibilityText ?? 'Only download content when you have the right to do so. Respect creators’ rights and each platform’s terms. Availability depends on the source platform, privacy settings, region, and access restrictions.'
  const relatedLabel = page.relatedLabel ?? 'Related guides'
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + escapeHtml(page.title) + '</title>')
  html = html.replace(/<html[^>]*>/i, '<html lang="' + lang + '">')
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

  const relatedLinksHtml = (page.relatedLinks ?? []).length
    ? '<p>' + escapeHtml(relatedLabel) + ': ' + page.relatedLinks.map(([label, href]) => '<a href="' + escapeHtml(href) + '">' + escapeHtml(label) + '</a>').join(' · ') + '</p>'
    : ''
  const staticContent = [
    '<main>',
    '<section><p>' + escapeHtml(eyebrow) + '</p><h1>' + escapeHtml(page.heading) + '</h1><p>' + escapeHtml(page.intro) + '</p><p><a href="/">' + escapeHtml(ctaPrimary) + '</a> · <a href="/platforms">' + escapeHtml(ctaSecondary) + '</a></p><p>' + escapeHtml(signInNote) + '</p>' + relatedLinksHtml + '</section>',
    '<section><h2>' + escapeHtml(stepsHeading) + '</h2><ol>' + page.steps.map(([title, description]) => '<li><h3>' + escapeHtml(title) + '</h3><p>' + escapeHtml(description) + '</p></li>').join('') + '</ol></section>',
    '<section><h2>' + escapeHtml(faqHeading) + '</h2>' + page.faqs.map(([question, answer]) => '<article><h3>' + escapeHtml(question) + '</h3><p>' + escapeHtml(answer) + '</p></article>').join('') + '</section>',
    '<section><h2>' + escapeHtml(responsibilityTitle) + '</h2><p>' + escapeHtml(responsibilityText) + '</p></section>',
    '</main>'
  ].join('')

  html = html.replace('<div id="app"></div>', '<div id="app">' + staticContent + '</div>')
  const outputDirectory = path.join(dist, page.slug)
  await mkdir(outputDirectory, { recursive: true })
  await writeFile(path.join(outputDirectory, 'index.html'), html, 'utf8')
  process.stdout.write('Prerendered /' + page.slug + '\n')
}
