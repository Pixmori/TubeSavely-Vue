<template>
  <div class="relative min-h-screen overflow-x-clip">
    <BackgroundEffect />
    <div class="relative flex flex-col items-center min-h-screen max-w-5xl mx-auto px-4 py-16">
      <Navigation />

      <main class="w-full mt-5 space-y-10">
        <section class="rounded-2xl border border-white/20 dark:border-gray-700/30 bg-white/60 dark:bg-gray-800/60 p-8 lg:p-12 shadow-lg">
          <p class="text-sm font-semibold uppercase tracking-wider text-[#f32b2b] mb-3">{{ page.eyebrow ?? 'Free online video downloader' }}</p>
          <h1 class="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-5">{{ page.heading }}</h1>
          <p class="text-lg leading-relaxed text-gray-600 dark:text-gray-300 max-w-3xl">{{ page.intro }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <router-link to="/" class="inline-flex items-center rounded-lg bg-[#f32b2b] px-6 py-3 font-semibold text-white hover:bg-[#df2424] transition-colors">
              {{ page.ctaPrimary ?? 'Open TubeSavely' }}
            </router-link>
            <router-link to="/platforms" class="inline-flex items-center rounded-lg border border-gray-300 dark:border-gray-600 px-6 py-3 font-semibold text-gray-700 dark:text-gray-200 hover:border-[#f32b2b] transition-colors">
              {{ page.ctaSecondary ?? 'View supported platforms' }}
            </router-link>
          </div>
          <p class="mt-4 text-sm text-gray-500 dark:text-gray-400">{{ page.signInNote ?? 'Free to use. Sign in is required before parsing and downloading.' }}</p>
          <p v-if="page.relatedLinks?.length" class="mt-3 text-sm text-gray-500 dark:text-gray-400">
            {{ page.relatedHeading ?? 'Related guides' }}:
            <router-link v-for="link in page.relatedLinks" :key="link.to" :to="link.to" class="font-semibold text-[#f32b2b] hover:underline">{{ link.label }}</router-link>
          </p>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-3 gap-5" :aria-label="page.stepsHeading ?? 'How to download'">
          <article v-for="(step, index) in page.steps" :key="step.title" class="rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 p-6">
            <span class="text-sm font-bold text-[#f32b2b]">STEP {{ index + 1 }}</span>
            <h2 class="mt-3 text-lg font-semibold text-gray-900 dark:text-white">{{ step.title }}</h2>
            <p class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">{{ step.description }}</p>
          </article>
        </section>

        <section class="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 p-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">{{ page.benefitsTitle }}</h2>
          <p class="text-gray-600 dark:text-gray-300 leading-relaxed">{{ page.benefitsIntro }}</p>
          <ul class="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
            <li v-for="benefit in page.benefits" :key="benefit" class="flex items-start gap-3 text-gray-700 dark:text-gray-200">
              <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#f32b2b]"></span>
              <span>{{ benefit }}</span>
            </li>
          </ul>
        </section>

        <section class="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 p-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">{{ page.faqHeading ?? 'Frequently asked questions' }}</h2>
          <div class="space-y-6">
            <article v-for="faq in page.faqs" :key="faq.question">
              <h3 class="font-semibold text-gray-900 dark:text-white">{{ faq.question }}</h3>
              <p class="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">{{ faq.answer }}</p>
            </article>
          </div>
        </section>

        <section class="rounded-2xl border border-[#f32b2b]/20 bg-[#f32b2b]/5 p-8">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">{{ page.responsibilityTitle ?? 'Use TubeSavely responsibly' }}</h2>
          <p class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {{ page.responsibilityText ?? 'Only download content when you have the right to do so. Respect creators\' rights and each platform\'s terms. Availability depends on the source platform, privacy settings, region, and access restrictions.' }}
          </p>
        </section>
      </main>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import Navigation from '../components/layout/Navigation.vue'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import Footer from '../components/layout/Footer.vue'

type PlatformPage = {
  heading: string
  intro: string
  benefitsTitle: string
  benefitsIntro: string
  steps: { title: string; description: string }[]
  benefits: string[]
  faqs: { question: string; answer: string }[]
  // Optional per-page labels. All default to the English strings used by
  // the original three landing pages, so existing pages render unchanged.
  eyebrow?: string
  ctaPrimary?: string
  ctaSecondary?: string
  signInNote?: string
  stepsHeading?: string
  faqHeading?: string
  responsibilityTitle?: string
  responsibilityText?: string
  relatedHeading?: string
  relatedLinks?: { label: string; to: string }[]
}

const pages: Record<string, PlatformPage> = {
  youtube: {
    heading: 'YouTube Video Downloader',
    intro: 'Save videos from publicly accessible YouTube links with TubeSavely. Paste a video URL, review the formats returned by the source, and choose an available option for offline viewing.',
    benefitsTitle: 'A straightforward way to save YouTube videos',
    benefitsIntro: 'TubeSavely keeps the workflow simple and shows the formats made available for the video you submit. Quality and format options can vary by video and source restrictions.',
    steps: [
      { title: 'Copy a YouTube link', description: 'Copy the URL of a YouTube video that you are allowed to save.' },
      { title: 'Sign in and paste it', description: 'Open TubeSavely, sign in to your account, and paste the link into the downloader.' },
      { title: 'Choose an available format', description: 'Review the returned formats and select an option to download.' }
    ],
    benefits: ['Free video parsing and downloads', 'Available formats are shown before downloading', 'Download history stays associated with your account', 'Works in a modern desktop or mobile browser'],
    faqs: [
      { question: 'Is TubeSavely free to use?', answer: 'Yes. Video parsing and downloads are free. You need to sign in before using the parsing and download features.' },
      { question: 'Can I choose video quality?', answer: 'TubeSavely displays the formats and quality options returned for the submitted video. Available options vary by video.' },
      { question: 'Can I download private or restricted videos?', answer: 'No guarantee is made for private, age-restricted, region-restricted, or otherwise inaccessible videos. Only use content you are authorized to access and save.' },
      { question: 'Why might a YouTube link fail?', answer: 'The video may be unavailable, restricted, or temporarily inaccessible, or the source platform may have changed its delivery methods.' }
    ]
  },
  tiktok: {
    heading: 'TikTok Video Downloader',
    intro: 'Use TubeSavely to parse supported, publicly accessible TikTok video links and review the available download formats. Paste a link to get started with a simple browser-based workflow.',
    benefitsTitle: 'Download supported TikTok videos in a few steps',
    benefitsIntro: 'TubeSavely retrieves video information and the media formats available from the source. Results can vary with privacy settings, regional availability, and TikTok access controls.',
    steps: [
      { title: 'Copy a TikTok video link', description: 'Use the share option on a video you are permitted to download and copy its link.' },
      { title: 'Sign in and submit the link', description: 'Open TubeSavely, sign in, and paste the TikTok URL into the input field.' },
      { title: 'Review and download', description: 'Choose from the formats returned for that video and start your download.' }
    ],
    benefits: ['Free parsing and downloading', 'Supports standard TikTok video links when accessible', 'See available formats before downloading', 'Keep extraction history linked to your account'],
    faqs: [
      { question: 'Is the TikTok downloader free?', answer: 'Yes. TubeSavely provides video parsing and downloads for free. Sign-in is required to use these features.' },
      { question: 'Does it work with every TikTok video?', answer: 'No. Private, removed, region-restricted, or otherwise inaccessible videos may not be available. Platform changes can also affect extraction.' },
      { question: 'Does TubeSavely remove the TikTok watermark?', answer: 'TubeSavely does not promise watermark removal. The result depends on the media formats provided by the source.' },
      { question: 'Can I download someone else’s TikTok video?', answer: 'Only download videos when you have permission or another lawful basis to do so. Respect the creator’s rights and TikTok’s terms.' }
    ]
  },
  instagram: {
    heading: 'Instagram Reels and Video Downloader',
    intro: 'Save supported, publicly accessible Instagram video and Reel links with TubeSavely. Submit a link, review the media information returned by the source, and choose an available download option.',
    benefitsTitle: 'A simple workflow for supported Instagram videos',
    benefitsIntro: 'TubeSavely can process supported Instagram video links when the source makes the media accessible. Private accounts, login-gated posts, and restricted content may not be available.',
    steps: [
      { title: 'Copy an Instagram link', description: 'Copy the link to a public Reel or video that you have permission to save.' },
      { title: 'Sign in to TubeSavely', description: 'Open the downloader, sign in, and paste the Instagram link.' },
      { title: 'Select an available download', description: 'Review the returned media and choose an available format to save.' }
    ],
    benefits: ['Free parsing and downloading', 'Supports accessible Instagram video links', 'Review media details before downloading', 'Keep extraction history in your account'],
    faqs: [
      { question: 'Can I download Instagram Reels?', answer: 'Supported, publicly accessible Reel links may be parsed. Availability depends on the post and Instagram access restrictions.' },
      { question: 'Can I download videos from a private account?', answer: 'Private or login-restricted content is not guaranteed to work. TubeSavely does not bypass account privacy settings.' },
      { question: 'Is the Instagram downloader free?', answer: 'Yes. Parsing and downloading are free, but you must sign in before using these features.' },
      { question: 'Why is an Instagram link unavailable?', answer: 'The post may be private, deleted, region-restricted, or temporarily inaccessible, or Instagram may have changed its delivery behavior.' }
    ]
  },
  // Verb-phrase angle: "download a YouTube video" as an action (MP4 / HD /
  // no software to install), rather than the tool-noun angle of the
  // existing /youtube-video-downloader page. Copy is written to differ from
  // that page so the two YouTube pages do not compete on identical text.
  'download-youtube-video': {
    heading: 'Download YouTube Video',
    intro: 'Download a YouTube video in minutes: paste the link of a video you are allowed to save, sign in, and pick an MP4 format in the quality you want. TubeSavely runs entirely in your browser — nothing to install.',
    benefitsTitle: 'Download YouTube videos as MP4, in HD when available',
    benefitsIntro: 'TubeSavely lists the MP4 formats the source makes available for your link, so you can see the quality options before you save anything. HD options appear when the source provides them.',
    steps: [
      { title: 'Paste the YouTube link', description: 'Copy the URL from a YouTube video you are allowed to save and paste it into TubeSavely.' },
      { title: 'Sign in and choose MP4', description: 'Sign in, submit the link, and pick an MP4 format from the options returned for that video.' },
      { title: 'Save it — no software needed', description: 'Start the download right in your browser. There is nothing to install and no desktop app to set up.' }
    ],
    benefits: ['Free MP4 downloads from public YouTube links', 'HD quality when the source provides it', 'No software to install — works in the browser', 'See formats and quality before you download'],
    faqs: [
      { question: 'Is it free to download a YouTube video?', answer: 'Yes. TubeSavely does not charge for parsing or downloading. Sign in is required before you can parse a link or start a download.' },
      { question: 'Can I download a YouTube video as MP4?', answer: 'TubeSavely shows the formats returned for your link. MP4 is commonly available; the exact options depend on the video and the formats the source provides.' },
      { question: 'Can I choose HD quality?', answer: 'When the source returns HD formats for a video, they appear in the format list and you can pick one. Not every video offers HD.' },
      { question: 'Do I need to install any software?', answer: 'No. TubeSavely runs in your browser. Paste a link, sign in, and download — there is no desktop app to install.' },
      { question: 'What should I do if a YouTube link fails?', answer: 'Check that the link is public and the video is still available. Private, age-restricted, region-restricted, or removed videos may not work, and the source platform sometimes changes how it delivers videos.' }
    ],
    relatedLinks: [{ label: 'YouTube Video Downloader', to: '/youtube-video-downloader' }]
  },
  // Honesty rule for this page: TubeSavely does NOT promise watermark
  // removal. The intro and the first FAQ state this explicitly; the page
  // sells "check the formats first", never "guaranteed no watermark".
  'tiktok-no-watermark': {
    heading: 'TikTok No Watermark Downloader',
    intro: 'Looking for a TikTok video without the watermark? Paste a public TikTok link into TubeSavely, sign in, and review the formats the source returns. Whether a watermark-free version is available depends on the formats provided by the source — TubeSavely does not guarantee watermark removal.',
    benefitsTitle: 'Check the available formats before you download',
    benefitsIntro: 'TubeSavely shows you what the source makes available for your TikTok link, so you can see the formats on offer before you save anything. A watermark-free format appears only when the source provides one.',
    steps: [
      { title: 'Copy the TikTok link', description: 'Use the share option on a public TikTok video you are allowed to save and copy its link.' },
      { title: 'Sign in and submit it', description: 'Open TubeSavely, sign in, and paste the TikTok URL into the downloader.' },
      { title: 'Review the formats first', description: 'Look at the formats returned for the video. If a watermark-free version is among them, choose it; if it is not, you will see what is available.' }
    ],
    benefits: ['Free parsing for public TikTok links', 'Formats are shown before you download', 'No software to install', 'Download history stays with your account'],
    faqs: [
      { question: 'Does TubeSavely guarantee a TikTok video without a watermark?', answer: 'No. TubeSavely does not promise watermark removal. Whether a watermark-free version is available depends on the media formats provided by the source — check the formats returned for your link before downloading.' },
      { question: 'How can I tell if a watermark-free version is available?', answer: 'Submit the link and review the format list. If the source provides a version without a watermark, it appears there; if it does not, only the watermarked formats will be listed.' },
      { question: 'Is the TikTok downloader free?', answer: 'Yes. Parsing and downloading are free. You need to sign in before using these features.' },
      { question: 'Does it work with every TikTok video?', answer: 'No. Private, removed, region-restricted, or otherwise inaccessible videos may not be available, and platform changes can affect extraction.' },
      { question: 'Can I download someone else’s TikTok video?', answer: 'Only download videos when you have permission or another lawful basis to do so. Respect the creator’s rights and TikTok’s terms.' }
    ],
    relatedLinks: [{ label: 'TikTok Video Downloader', to: '/tiktok-video-downloader' }]
  },
  // Chinese page. All copy is in Chinese; the template labels above are
  // overridden per page (eyebrow / buttons / FAQ heading / responsibility).
  'youtube-zh': {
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
    relatedHeading: '相关指南',
    benefitsTitle: '免费下载 YouTube 视频，支持 MP4',
    benefitsIntro: 'TubeSavely 会列出来源为你的链接提供的 MP4 格式，下载前就能看到可选画质。有高清格式时也可以选择。',
    steps: [
      { title: '复制 YouTube 视频链接', description: '复制你有权保存的 YouTube 视频链接。' },
      { title: '登录并粘贴链接', description: '打开 TubeSavely，登录账号，把链接粘贴到下载框里。' },
      { title: '选择格式并保存', description: '查看返回的格式列表，选择 MP4 和想要的画质，开始下载。' }
    ],
    benefits: ['免费解析和下载公开 YouTube 视频', '支持 MP4，高清格式可用时可选', '无需安装软件，浏览器里直接用', '下载前就能看到可选格式和画质'],
    faqs: [
      { question: 'YouTube视频下载是免费的吗？', answer: '是的，TubeSavely 的解析和下载都是免费的。解析链接和开始下载前需要登录账号。' },
      { question: '怎么下载 YouTube 视频？', answer: '复制公开视频链接，在 TubeSavely 登录后粘贴提交，查看返回的格式列表，选择 MP4 格式保存即可。' },
      { question: '能选画质和 MP4 格式吗？', answer: '可以。TubeSavely 会显示来源为该视频提供的格式和画质选项，MP4 通常都有；具体可选画质取决于视频和来源提供的格式。' },
      { question: '需要安装软件吗？', answer: '不需要。TubeSavely 直接在浏览器里运行，粘贴链接、登录、下载即可，不用装桌面软件。' },
      { question: '链接下载失败怎么办？', answer: '先确认链接是公开的、视频仍然可以观看。私有、年龄限制、地区限制或已删除的视频可能无法下载；来源平台的播放方式偶尔也会变化。' }
    ],
    relatedLinks: [{ label: 'YouTube Video Downloader', to: '/youtube-video-downloader' }]
  }
}

const route = useRoute()
const slug = computed(() => typeof route.meta.platform === 'string' ? route.meta.platform : 'youtube')
const page = computed(() => pages[slug.value] || pages.youtube)
const schemaId = 'platform-landing-faq-schema'

const syncFaqSchema = () => {
  const existing = document.getElementById(schemaId)
  if (existing) existing.remove()

  const script = document.createElement('script')
  script.id = schemaId
  script.type = 'application/ld+json'
  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.value.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer }
    }))
  })
  document.head.appendChild(script)
}

onMounted(syncFaqSchema)
watch(page, syncFaqSchema)
onBeforeUnmount(() => document.getElementById(schemaId)?.remove())
</script>
