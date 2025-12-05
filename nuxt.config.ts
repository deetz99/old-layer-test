// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  extends: [
    '@daxiom/nuxt-core-layer-test'
  ],
  future: {
    compatibilityVersion: 4
  }
})
