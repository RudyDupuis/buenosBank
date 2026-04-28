export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss'],

  ssr: true,

  typescript: {
    strict: true,
    shim: false,
  },

  runtimeConfig: {
    jwtSecret: process.env.JWT_SECRET,
    public: {},
  },

  app: {
    head: {
      title: 'BuenoBanque',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Gérez vos BuenosDollar — la monnaie du Kinder Bueno' },
      ],
    },
  },
})
