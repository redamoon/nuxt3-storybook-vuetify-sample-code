import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Keep the Nuxt 3 layout (app.vue / components / plugins at repo root).
  srcDir: '.',
  dir: {
    app: 'app'
  },
  devtools: { enabled: true },
  build: {
    transpile: ['vuetify']
  },
  plugins: [
    '~/plugins/vuetify.ts'
  ],
  modules: [
    (_options, nuxt) => {
      nuxt.hooks.hook('vite:extendConfig', (config) => {
        config.plugins ||= []
        config.plugins.push(vuetify({ autoImport: true }))
      })
    }
    // ...
  ],
  vite: {
    vue: {
      template: {
        transformAssetUrls
      }
    }
  }
})
