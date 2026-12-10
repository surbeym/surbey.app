import { defineConfig } from 'vitepress'

const siteName = 'Glance Pass'
const siteDescription = 'Flight details and boarding pass barcodes on your Garmin watch, a glance away.'
const siteUrl = 'https://surbey.app'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'G-Pass', // browser tab title
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: { hostname: siteUrl },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#0a7cff' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:title', content: siteName }],
    ['meta', { property: 'og:description', content: siteDescription }],
    ['meta', { property: 'og:url', content: siteUrl }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: siteName }],
    ['meta', { name: 'twitter:description', content: siteDescription }]
  ],

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    siteTitle: siteName,
    logo: '/logo.svg',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Devices', link: '/devices' },
      { text: 'Beta', link: '/beta' },
      { text: 'Privacy', link: '/privacy' },
      { text: 'FAQ', link: '/faq' }
    ],

    sidebar: [
      { text: 'Supported Devices', link: '/devices' },
      { text: 'Beta', link: '/beta' },
      { text: 'Privacy', link: '/privacy' },
      { text: 'FAQ', link: '/faq' }
    ],

    lastUpdated: {
      text: 'Last updated',
      formatOptions: { dateStyle: 'medium' }
    },

    footer: {
      message: 'Glance Pass is an independent app and is not affiliated with or endorsed by Garmin or any airline.',
      copyright: `© ${new Date().getFullYear()} Glance Pass`
    }
  }
})
