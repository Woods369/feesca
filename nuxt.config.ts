// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  modules: [

  ],
  nitro: {
    preset: 'vercel-static'
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true }
})
