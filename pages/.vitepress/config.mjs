import { defineConfig } from 'vitepress';

export default defineConfig({
  title: 'StaticHub Theme',
  description: 'Documentation of the StaticHub theme for Hugo',
  lang: 'en',
  base: '/statichub-hugotheme/',
  srcExclude: ['README.md'],
  // Hugo's shortcode syntax inside Markdown
  markdown: { languageAlias: { hugo: 'md', 'go-html-template': 'html' } },
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/getting-started' },
      { text: 'Shortcodes', link: '/shortcodes/' },
      { text: 'Galleries', link: '/galleries/' },
      { text: 'Demo', link: 'https://hugo-demo.stefanwarnat.de' },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting started', link: '/getting-started' },
          { text: 'Configuration', link: '/configuration' },
          { text: 'Header and menu', link: '/header-and-menu' },
          { text: 'Several languages', link: '/languages' },
          { text: 'Opening hours', link: '/opening-hours' },
          { text: 'Notices', link: '/notices' },
          { text: 'News', link: '/news' },
          { text: 'Search engines', link: '/search-engines' },
          { text: 'Pages and images', link: '/pages-and-images' },
          { text: 'Reading offline', link: '/offline' },
          { text: 'Customizing', link: '/customizing' },
          { text: 'Migrating to English names', link: '/migration' },
        ],
      },
      {
        text: 'Shortcodes',
        items: [
          { text: 'Overview', link: '/shortcodes/' },
          { text: 'Slider and layers', link: '/shortcodes/slider' },
          { text: 'Hero and search bar', link: '/shortcodes/hero' },
          { text: 'Edge', link: '/shortcodes/edge' },
          { text: 'Structure', link: '/shortcodes/structure' },
          { text: 'Text and images', link: '/shortcodes/content' },
          { text: 'Text blocks', link: '/shortcodes/blocks' },
          { text: 'Prices and tables', link: '/shortcodes/prices' },
          { text: 'Timeline and steps', link: '/shortcodes/timeline' },
          { text: 'Teasers and offers', link: '/shortcodes/teasers' },
          { text: 'Reviews', link: '/shortcodes/reviews' },
          { text: 'Events', link: '/shortcodes/events' },
          { text: 'Team', link: '/shortcodes/team' },
          { text: 'Video', link: '/shortcodes/video' },
          { text: 'Map and places', link: '/shortcodes/map' },
          { text: 'Forms', link: '/shortcodes/forms' },
        ],
      },
      {
        text: 'Galleries',
        items: [
          { text: 'Using galleries', link: '/galleries/' },
          { text: 'The twelve layouts', link: '/galleries/layouts' },
          { text: 'Lightbox', link: '/galleries/lightbox' },
        ],
      },
    ],
    search: { provider: 'local' },
    outline: [2, 3],
    socialLinks: [{ icon: 'github', link: 'https://github.com/swarnat/statichub-hugotheme' }],
    editLink: { pattern: 'https://github.com/swarnat/statichub-hugotheme/edit/main/pages/:path' },
  },
});
