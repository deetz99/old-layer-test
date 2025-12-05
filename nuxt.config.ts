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
  },
  hooks: {
    'app:resolve': (nuxtApp) => {
      
      const pluginIndex = nuxtApp.plugins.findIndex(p => 
        p.src.includes('@daxiom/nuxt-core-layer-test') && p.src.includes('auth-api.ts')
      );

      if (pluginIndex > -1) {
        nuxtApp.plugins.splice(pluginIndex, 1);
        console.log('Successfully overrode auth api plugin.');
      }
    }
  },

  runtimeConfig: {
    public: {
      authApiKey: process.env.NUXT_AUTH_API_KEY || '',
    }
  }
})
