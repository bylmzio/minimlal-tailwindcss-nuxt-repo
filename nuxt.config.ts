import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  runtimeConfig: {
    endpoint: process.env.NUXT_ENDPOINT,
    clientId: process.env.NUXT_CLIENT_ID,
    clientSecret: process.env.NUXT_CLIENT_SECRET,
    businessGroupId: process.env.NUXT_BUSINESS_GROUP_ID,
    public: {
      shopware: {
        useUserContextInSSR: true,
        endpoint: process.env.NUXT_PUBLIC_SHOPWARE_ENDPOINT,
        accessToken: process.env.NUXT_PUBLIC_SHOPWARE_ACCESS_TOKEN,
        devStorefrontUrl: process.env.NUXT_PUBLIC_STOREFRONT_URL,
      },
    },
  },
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
