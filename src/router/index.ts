import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'
import Home from '../views/Home.vue'
import { updateSeo } from '../utils/seo'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: { requiresAuth: false }
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/About.vue')
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/Contact.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/Login.vue'),
      meta: { guest: true }
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/Register.vue'),
      meta: { guest: true }
    },
    {
      path: '/terms',
      name: 'terms',
      component: () => import('../views/Terms.vue')
    },
    {
      path: '/privacy',
      name: 'privacy',
      component: () => import('../views/Privacy.vue')
    },
    {
      path: '/data-deletion',
      name: 'data-deletion',
      component: () => import('../views/DataDeletion.vue')
    },
    {
      path: '/platforms',
      name: 'platforms',
      component: () => import('../views/Platforms.vue')
    },
    {
      path: '/youtube-video-downloader',
      name: 'youtube-video-downloader',
      component: () => import('../views/PlatformLanding.vue'),
      meta: {
        platform: 'youtube',
        title: 'YouTube Video Downloader - Free Online | TubeSavely',
        description: 'Download supported YouTube videos for free with TubeSavely. Sign in, paste a public video link, and choose an available format.'
      }
    },
    {
      path: '/tiktok-video-downloader',
      name: 'tiktok-video-downloader',
      component: () => import('../views/PlatformLanding.vue'),
      meta: {
        platform: 'tiktok',
        title: 'TikTok Video Downloader - Free Online | TubeSavely',
        description: 'Download supported TikTok videos for free with TubeSavely. Paste a public video link, review available formats, and save your video.'
      }
    },
    {
      path: '/instagram-video-downloader',
      name: 'instagram-video-downloader',
      component: () => import('../views/PlatformLanding.vue'),
      meta: {
        platform: 'instagram',
        title: 'Instagram Reels Video Downloader - Free | TubeSavely',
        description: 'Download supported public Instagram Reels and videos for free with TubeSavely. Sign in and choose an available download format.'
      }
    },
    {
      path: '/download-youtube-video',
      name: 'download-youtube-video',
      component: () => import('../views/PlatformLanding.vue'),
      meta: {
        platform: 'download-youtube-video',
        title: 'Download YouTube Video - Free Online MP4 Downloader | TubeSavely',
        description: 'Download YouTube videos for free with TubeSavely. Paste a public YouTube link, sign in, and choose an available MP4 format — no software to install.'
      }
    },
    {
      path: '/tiktok-no-watermark',
      name: 'tiktok-no-watermark',
      component: () => import('../views/PlatformLanding.vue'),
      meta: {
        platform: 'tiktok-no-watermark',
        title: 'TikTok No Watermark Downloader - Free Online | TubeSavely',
        description: 'Download TikTok videos and check the formats available with TubeSavely. Paste a public TikTok link, sign in, and review the formats returned — watermark-free results depend on the source formats.'
      }
    },
    {
      path: '/youtube-shipin-xiazai',
      name: 'youtube-shipin-xiazai',
      component: () => import('../views/PlatformLanding.vue'),
      meta: {
        platform: 'youtube-zh',
        title: 'YouTube视频下载 - 免费在线下载 | TubeSavely',
        description: '免费在线下载 YouTube 视频，粘贴公开视频链接，登录后选择可用格式保存。无需安装软件，支持 MP4。'
      }
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('../views/Profile.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../views/Settings.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/credits-history',
      name: 'credits-history',
      component: () => import('../views/CreditsHistory.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/download-history',
      name: 'download-history',
      component: () => import('../views/VideoHistory.vue'),
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/payment/result',
      redirect: '/',
      meta: { requiresAuth: true }
    },
    {
      path: '/auth/oauth/:provider/callback',
      redirect: to => {
        const { provider } = to.params
        const { code, state, error } = to.query
        return {
          path: '/login',
          query: { code, state, error, oauth_provider: provider }
        }
      }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFound.vue')
    }
  ],
  scrollBehavior(_, __, savedPosition) {
    return savedPosition || { top: 0 }
  }
})

// 修复路由守卫逻辑
router.beforeEach(async (to, _, next) => {
  const userStore = useUserStore()
  // const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    // 如果需要认证但用户未登录，重定向到登录页
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else if (to.meta.guest && userStore.isLoggedIn) {
    // 如果是访客页面但用户已登录，重定向到首页
    next('/')
  } else {
    next()
  }
})

export default router


router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'TubeSavely - Free Online Video Downloader'
  const description = typeof to.meta.description === 'string'
    ? to.meta.description
    : 'Download supported videos from popular platforms with TubeSavely. Free video parsing and downloads with account sign-in.'
  updateSeo({ title, description, canonicalPath: to.path })
})
