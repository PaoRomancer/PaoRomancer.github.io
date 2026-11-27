// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  ssr: false,
  app: {
    baseURL: '/', // ใช้แค่ '/' สำหรับ Repository ชื่อ username.github.io
    buildAssetsDir: 'assets',
    head: {
      // Fonts load from <head> (with preconnect) instead of a CSS @import, so text renders sooner
      link: [
        // Browser-tab icon (baseURL is '/', so this path resolves from public/)
        { rel: 'icon', type: 'image/png', href: '/images/my_icon_portfolio.png' },
        { rel: 'apple-touch-icon', href: '/images/my_icon_portfolio.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Bentham&family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=IBM+Plex+Sans+Thai:wght@400;500;600&family=Manrope:wght@400;500;600;700&display=swap' },
      ],
    },
  },

  modules: [
    '@nuxtjs/tailwindcss'
  ]
})
