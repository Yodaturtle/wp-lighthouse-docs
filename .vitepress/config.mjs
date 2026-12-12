import { defineConfig } from 'vitepress'
import sidebar from './sidebar.mjs'

const base = '/wp-lighthouse-docs/'
const site = 'https://yodaturtle.github.io' + base
const repo = 'https://github.com/Yodaturtle/wp-lighthouse'

export default defineConfig({
  lang: 'en',
  title: 'WP Lighthouse',
  description: 'Self-hosted central management for WordPress sites: updates, private plugin repository, backups and staging, security, monitoring and users.',
  base,
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md'],
  sitemap: { hostname: site },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'logo.svg' }],
    ['meta', { name: 'theme-color', content: '#0969c9' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'WP Lighthouse' }],
    ['meta', { property: 'og:image', content: site + 'og.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: site + 'og.png' }]
  ],
  transformPageData(page) {
    const url = site + page.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    page.frontmatter.head ??= []
    page.frontmatter.head.push(
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:title', content: page.title ? page.title + ' · WP Lighthouse' : 'WP Lighthouse' }],
      ['meta', { property: 'og:description', content: page.frontmatter.description || page.description || '' }]
    )
  },
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Manual', link: '/features' },
      { text: 'Releases', link: repo + '/releases' }
    ],
    sidebar: [{ text: 'Manual', items: sidebar }],
    socialLinks: [{ icon: 'github', link: repo }],
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    footer: {
      message: 'Released under the GPL-3.0-or-later. Software and manual were developed with the help of AI.'
    }
  }
})
