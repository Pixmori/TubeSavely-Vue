
<template>
  <div class="relative min-h-screen overflow-x-clip">
    <BackgroundEffect />
    
    <div class="relative flex flex-col items-center min-h-screen max-w-4xl mx-auto px-4 py-16">
      <Navigation />

      <div class="w-full backdrop-blur-xl bg-white/50 dark:bg-gray-800/50 border border-white/20 dark:border-gray-700/30 rounded-2xl p-8 shadow-lg mt-5">
        <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-6">{{ t('Terms and Ethics of Use') }}</h1>
        
        <div class="space-y-6">
          <p class="text-gray-600 dark:text-gray-300">
            {{ t('Welcome to TubeSavely. By using our service, you agree to comply with and be bound by the following terms and conditions:') }}
          </p>

          <div class="space-y-4">
            <div class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <h2 class="text-xl font-semibold text-gray-800 dark:text-white mb-4">{{ t('1. Usage Guidelines') }}</h2>
              <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>{{ t('You will not use this service for any illegal purposes or activities') }}</li>
                <li>{{ t('You will respect copyright and intellectual property rights of content creators') }}</li>
                <li>{{ t('You will not abuse, hack, or attempt to overload our service') }}</li>
                <li>{{ t('You understand that we are not responsible for the content you download') }}</li>
                <li>{{ t('You agree to use the service in compliance with all applicable laws') }}</li>
                <li>{{ t('You will not use automated scripts or bots to access the service') }}</li>
              </ul>
            </div>

            <div class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <h2 class="text-xl font-semibold text-gray-800 dark:text-white mb-4">{{ t('2. Privacy & Security') }}</h2>
              <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>{{ t('We do not store your downloaded content on our servers') }}</li>
                <li>{{ t('We respect your privacy and do not track your download history') }}</li>
                <li>{{ t('We use industry-standard encryption to protect your data') }}</li>
                <li>{{ t('We do not share your personal information with third parties') }}</li>
                <li>{{ t('We may collect anonymous usage statistics to improve our service') }}</li>
                <li>{{ t('You can request deletion of your account data at any time') }}</li>
              </ul>
            </div>

            <div class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <h2 class="text-xl font-semibold text-gray-800 dark:text-white mb-4">{{ t('3. Fair Use Policy') }}</h2>
              <p class="text-gray-600 dark:text-gray-300 mb-3">
                {{ t('"Fair use" or "fair dealing" varies by country and jurisdiction. The following guidelines apply, but users must verify what is permitted in their location:') }}
              </p>
              <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>{{ t('Only download content that you have the right to access') }}</li>
                <li>{{ t('Use downloaded content in accordance with applicable laws') }}</li>
                <li>{{ t('Do not distribute copyrighted material without permission') }}</li>
                <li>{{ t('Respect content creators and their intellectual property rights') }}</li>
                <li>{{ t('Use downloaded content for personal, non-commercial purposes only') }}</li>
                <li>{{ t('Be aware that downloading may violate platform Terms of Service') }}</li>
                <li>{{ t('Report any misuse or abuse of the service that you encounter') }}</li>
              </ul>
            </div>

            <div class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <h2 class="text-xl font-semibold text-gray-800 dark:text-white mb-4">{{ t('4. Service Limitations') }}</h2>
              <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>{{ t('We reserve the right to limit download speeds or bandwidth') }}</li>
                <li>{{ t('Service availability may vary based on your location') }}</li>
                <li>{{ t('Some features may require a registered account') }}</li>
                <li>{{ t('We may modify or discontinue services without prior notice') }}</li>
                <li>{{ t('Download quality depends on the source material') }}</li>
                <li>{{ t('Certain content may be unavailable due to regional restrictions') }}</li>
              </ul>
            </div>

            <div class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700">
              <h2 class="text-xl font-semibold text-gray-800 dark:text-white mb-4">{{ t('5. Updates and Changes') }}</h2>
              <p class="text-gray-600 dark:text-gray-300 mb-4">
                {{ t('We reserve the right to update these terms at any time. Significant changes will be notified to users via:') }}
              </p>
              <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>{{ t('Email notifications for registered users') }}</li>
                <li>{{ t('Website announcements') }}</li>
                <li>{{ t('In-app notifications') }}</li>
                <li>{{ t('Updates to this terms page') }}</li>
              </ul>
            </div>

            <div class="bg-white/50 dark:bg-gray-800/50 p-6 rounded-xl border border-gray-200 dark:border-gray-700 mt-4">
              <h2 class="text-xl font-semibold text-gray-800 dark:text-white mb-4">{{ t('6. Regional Restrictions') }}</h2>
              <p class="text-gray-600 dark:text-gray-300 mb-3">
                {{ t('TubeSavely\'s services may not be available or legal in all jurisdictions. Users are responsible for:') }}
              </p>
              <ul class="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                <li>{{ t('Verifying that use of this service is legal in their jurisdiction') }}</li>
                <li>{{ t('Understanding that laws regarding copyright and digital content vary by country') }}</li>
                <li>{{ t('Acknowledging that certain features may be restricted in some regions') }}</li>
                <li>{{ t('Complying with all local laws regarding content downloading and usage') }}</li>
              </ul>
            </div>
          </div>

          <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 p-4 rounded-lg mt-8">
            <p class="text-yellow-800 dark:text-yellow-200 text-sm">
              <strong>{{ t('Note:') }}</strong> {{ t('These terms are subject to change. Last updated:') }} {{ formattedDate }}
            </p>
          </div>

          <div class="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 p-4 rounded-lg mt-8">
            <h3 class="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">{{ t('Disclaimer') }}</h3>
            <p class="text-yellow-800 dark:text-yellow-200 text-sm">
              {{ t('TubeSavely provides this service "as is" without any warranties. We do not endorse or encourage copyright infringement. Users assume all legal responsibility for how they use this service. TubeSavely is not liable for any misuse of the service or any consequences resulting from such misuse. Many platforms explicitly prohibit the use of download tools in their Terms of Service - using TubeSavely may violate these terms.') }}
            </p>
          </div>

          <div class="flex justify-center mt-8">
            <router-link 
              :to="localizedPath('/contact')"
              class="btn-primary"
            >
              {{ t('Contact Support') }}
            </router-link>
          </div>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { locale, t, localizedPath } from '@/i18n'
import Navigation from '../components/layout/Navigation.vue'
import BackgroundEffect from '../components/BackgroundEffect.vue'
import Footer from '../components/layout/Footer.vue'

const formattedDate = computed(() => new Date('2026-10-01').toLocaleDateString(locale.value, {
  timeZone: 'UTC',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
}))
</script>
