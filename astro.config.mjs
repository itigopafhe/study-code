import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const description =
  '用語の暗記ではなく、仕組みと設計判断から学ぶ、執筆中の日本語ソフトウェア開発教科書。読む・引く・作るの3つの入口から学べます。';

export default defineConfig({
  site: 'https://itigopafhe.github.io',
  base: '/study-code',
  outDir: './docs',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  integrations: [
    mermaid({ autoTheme: true }),
    starlight({
      title: 'ソフトウェア開発総合技術教科書',
      description,
      defaultLocale: 'root',
      locales: {
        root: { label: '日本語', lang: 'ja' },
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/itigopafhe/study-code',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/itigopafhe/study-code/edit/main/',
      },
      lastUpdated: true,
      customCss: ['./src/styles/custom.css'],
      head: [
        { tag: 'meta', attrs: { property: 'og:type', content: 'website' } },
        {
          tag: 'meta',
          attrs: { property: 'og:title', content: 'ソフトウェア開発総合技術教科書' },
        },
        { tag: 'meta', attrs: { property: 'og:description', content: description } },
        {
          tag: 'meta',
          attrs: {
            property: 'og:url',
            content: 'https://itigopafhe.github.io/study-code/',
          },
        },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary' } },
      ],
      sidebar: [
        { label: 'はじめに', slug: 'start' },
        {
          label: '読む（教科書）',
          items: [
            { label: '巻の一覧と公開状況', slug: 'learn' },
            {
              label: '第1巻 第1章：コンピュータの仕組み',
              slug: 'learn/vol01/ch01-computer-architecture',
            },
            {
              label: '第2巻 第1章：ブラウザの動作原理とHTMLの構造設計',
              slug: 'learn/vol02/ch01-browser-rendering',
            },
          ],
        },
        {
          label: 'ルート（目的別）',
          items: [
            { label: 'ルート一覧', slug: 'routes' },
            { label: 'A: 最初のWebサイトを公開する', slug: 'routes/web-first' },
            { label: 'B: DBと認証のあるWebアプリを作る', slug: 'routes/web-app' },
            {
              label: 'C: AI生成コードをレビューする',
              slug: 'routes/ai-review',
            },
          ],
        },
        {
          label: '引く',
          items: [
            { label: '逆引き（困りごとから探す）', slug: 'lookup' },
            { label: '用語集', slug: 'glossary' },
          ],
        },
        { label: '実践題材', slug: 'projects' },
        { label: '学習ログ', slug: 'notes' },
        { label: '更新履歴', slug: 'changelog' },
        { label: 'この教科書について', slug: 'about' },
      ],
    }),
  ],
});
