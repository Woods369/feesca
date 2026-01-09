// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  modules: ['@nuxtjs/tailwindcss',  '@nuxt/fonts'],
  nitro: {
    preset: 'vercel-static'
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})