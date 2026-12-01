// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    strapiUrl: process.env.STRAPI_URL || 'https://api.freeirishticket.com'
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Exclusive Lottery Offer – Buy One, Get One Free! (2 Entries for £10)',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Exclusive Lottery Offer: Buy One, Get One Free! Get 2 entries for only £10 and double your chances.'
        }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Inter:wght@400;500;600;700;800;900&family=Roboto+Condensed:ital,wght@0,700;0,900;1,900&family=Roboto:ital,wght@0,700;0,900;1,700;1,900&display=swap'
        }
      ]
    }
  }
})
