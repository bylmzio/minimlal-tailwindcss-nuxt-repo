import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  modules: [
    '@shopware/nuxt-module',
  ],
  css: ['~/assets/main.css'],
  components: {
    dirs: [
      {
        path: '~/components',
        priority: 2,
      },
    ],
    global: true,
  },
  router: {
    options: {
      linkActiveClass: 'link-active',
      linkExactActiveClass: 'link-exact-active',
    },
  },
  nitro: {
    compressPublicAssets: true,
  },
  telemetry: false,
  devtools: { enabled: true },
  debug: true,
  vite: {
    plugins: [tailwindcss()],
  },
  extends: ['@shopware/composables/nuxt-layer', '@shopware/cms-base-layer'],
});
