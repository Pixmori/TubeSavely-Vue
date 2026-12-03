<template>
  <div class="relative min-h-screen overflow-x-clip">
    <BackgroundEffect />
    <div class="relative flex flex-col items-center min-h-screen max-w-5xl mx-auto px-4 py-16">
      <Navigation />

      <main class="w-full mt-5 space-y-10">
        <section class="rounded-2xl border border-white/20 dark:border-gray-700/30 bg-white/60 dark:bg-gray-800/60 p-8 lg:p-12 shadow-lg">
          <p class="text-sm font-semibold uppercase tracking-wider text-[#f32b2b] mb-3">Free online video downloader</p>
          <h1 class="text-3xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-5">{{ page.heading }}</h1>
          <p class="text-lg leading-relaxed text-gray-600 dark:text-gray-300 max-w-3xl">{{ page.intro }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <router-link to="/" class="inline-flex items-center rounded-lg bg-[#f32b2b] px-6 py-3 font-semibold text-white hover:bg-[#df2424] transition-colors">
              Open TubeSavely
            </router-link>
            <router-link to="/platforms" class="inline-flex items-center rounded-lg border border-gray-300 dark:border-gray-600 px-6 py-3 font-semibold text-gray-700 dark:text-gray-200 hover:border-[#f32b2b] transition-colors">
              View supported platforms
            </router-link>
          </div>
          <p class="mt-4 text-sm text-gray-500 dark:text-gray-400">Free to use. Sign in is required before parsing and downloading.</p>
        </section>

        <section class="grid grid-cols-1 md:grid-cols-3 gap-5" aria-label="How to download">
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
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Frequently asked questions</h2>
          <div class="space-y-6">
            <article v-for="faq in page.faqs" :key="faq.question">
              <h3 class="font-semibold text-gray-900 dark:text-white">{{ faq.question }}</h3>
              <p class="mt-2 text-gray-600 dark:text-gray-300 leading-relaxed">{{ faq.answer }}</p>
            </article>
          </div>
        </section>

        <section class="rounded-2xl border border-[#f32b2b]/20 bg-[#f32b2b]/5 p-8">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white">Use TubeSavely responsibly</h2>
          <p class="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            Only download content when you have the right to do so. Respect creators' rights and each platform's terms. Availability depends on the source platform, privacy settings, region, and access restrictions.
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
