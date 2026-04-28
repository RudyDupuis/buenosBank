export default defineNuxtConfig({
  devtools: { enabled: true },

  srcDir: 'app/',

  serverDir: './server',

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

  devServer: {
    host: '0.0.0.0',
    port: 3000,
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
