import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type HeadConfig } from 'vitepress';
import identity from '../../PROJECT_IDENTITY.json';
import affiliateLinks from '../../data/affiliate-links.json';

const isIndexable = process.env.INDEXABLE !== 'false';
const baseUrl = identity.domain.replace(/\/$/, '');

const affiliateHosts = new Set(
  affiliateLinks
    .map((a) => {
      try {
        return new URL(a.primaryUrl).hostname;
      } catch {
        return '';
      }
    })
    .filter(Boolean)
);

function buildWebmasterVerifyHead(): HeadConfig[] {
  const tags: HeadConfig[] = [];
  if (process.env.SITE_VERIFY_GOOGLE) {
    tags.push(['meta', { name: 'google-site-verification', content: process.env.SITE_VERIFY_GOOGLE }]);
  }
  if (process.env.SITE_VERIFY_BING) {
    tags.push(['meta', { name: 'msvalidate.01', content: process.env.SITE_VERIFY_BING }]);
  }
  if (process.env.SITE_VERIFY_BAIDU) {
    tags.push(['meta', { name: 'baidu-site-verification', content: process.env.SITE_VERIFY_BAIDU }]);
  }
  if (process.env.SITE_VERIFY_SHENMA) {
    tags.push(['meta', { name: 'shenma-site-verification', content: process.env.SITE_VERIFY_SHENMA }]);
  }
  return tags;
}

function getRoutePath(relativePath: string): string {
  const clean = relativePath.replace(/\\/g, '/').replace(/\.md$/, '');
  if (clean === 'index') return '/';
  if (clean.endsWith('/index')) return `/${clean.slice(0, -'/index'.length)}/`;
  return `/${clean}/`;
}

export default defineConfig({
  lang: 'zh-CN',
  title: identity.brandNameZh,
  titleTemplate: `:title`,
  description: identity.subtitle,
  cleanUrls: true,
  lastUpdated: false,
  appearance: false,
  sitemap: undefined,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#196F65' }],
    ['meta', { property: 'og:site_name', content: identity.brandNameZh }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${baseUrl}/og/og-default.png` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ...buildWebmasterVerifyHead(),
  ],

  markdown: {
    headers: {
      level: [2, 3],
    },
    config(md) {
      const defaultRender =
        md.renderer.rules.link_open ||
        function (tokens, idx, options, _env, self) {
          return self.renderToken(tokens, idx, options);
        };

      md.renderer.rules.link_open = function (tokens, idx, options, env, self) {
        const hrefIndex = tokens[idx].attrIndex('href');
        if (hrefIndex >= 0) {
          const href = tokens[idx].attrs![hrefIndex][1];
          if (/^https?:\/\//i.test(href)) {
            let isAff = false;
            try {
              const host = new URL(href).hostname;
              if (affiliateHosts.has(host) || href.includes('aff') || href.includes('roxi123.us')) {
                isAff = true;
              }
            } catch {
              // ignore
            }
            tokens[idx].attrSet('target', '_blank');
            tokens[idx].attrSet('rel', isAff ? 'nofollow sponsored noopener' : 'noopener noreferrer');
          }
        }
        return defaultRender(tokens, idx, options, env, self);
      };
    },
  },

  transformHead({ pageData }) {
    const head: HeadConfig[] = [];
    const rel = pageData.relativePath;
    const fm = pageData.frontmatter || {};
    const is404 = rel === '404.md';
    const isSearch = rel === 'search/index.md';
    const pageNoIndex = fm.noindex === true || is404 || isSearch || !isIndexable;

    const routePath = is404 ? '/404.html' : getRoutePath(rel);
    const canonicalUrl = `${baseUrl}${routePath}`;
    const pageTitle = fm.seoTitle || fm.title || identity.brandNameZh;
    const pageDesc = fm.description || identity.subtitle;
    const dateModified = String(fm.dateModified || fm.date || '2026-12-14').slice(0, 10);

    head.push(['meta', { name: 'robots', content: pageNoIndex ? 'noindex, nofollow' : 'index, follow' }]);
    if (!is404) {
      head.push(['link', { rel: 'canonical', href: canonicalUrl }]);
    }
    head.push(['meta', { property: 'og:type', content: routePath === '/' ? 'website' : 'article' }]);
    head.push(['meta', { property: 'og:title', content: pageTitle }]);
    head.push(['meta', { property: 'og:description', content: pageDesc }]);
    head.push(['meta', { property: 'og:url', content: canonicalUrl }]);

    if (is404) return head;

    const orgId = `${baseUrl}/#organization`;
    const siteId = `${baseUrl}/#website`;
    const graph: Record<string, any>[] = [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: identity.brandNameZh,
        url: `${baseUrl}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/brand/logo.svg`,
        },
        sameAs: [identity.telegramUrl],
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        name: identity.brandNameZh,
        url: `${baseUrl}/`,
        inLanguage: 'zh-CN',
        publisher: { '@id': orgId },
      },
    ];

    const schemaType = fm.schemaType || (routePath === '/' ? 'WebPage' : 'Article');
    const mainEntity: Record<string, any> = {
      '@type': schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: pageTitle,
      description: pageDesc,
      inLanguage: 'zh-CN',
      isPartOf: { '@id': siteId },
      publisher: { '@id': orgId },
      dateModified,
    };
    if (schemaType === 'Article' || schemaType === 'TechArticle') {
      mainEntity.headline = fm.h1 || pageTitle;
      mainEntity.datePublished = String(fm.datePublished || '2026-12-14').slice(0, 10);
      mainEntity.author = { '@id': orgId };
    }
    if (schemaType === 'WebApplication') {
      mainEntity.applicationCategory = 'UtilitiesApplication';
      mainEntity.operatingSystem = 'Any';
    }
    graph.push(mainEntity);

    if (routePath !== '/') {
      const segs = routePath.split('/').filter(Boolean);
      const itemListElement = [
        { '@type': 'ListItem', position: 1, name: '首页', item: `${baseUrl}/` },
      ];
      let acc = '';
      segs.forEach((s, i) => {
        acc += `/${s}`;
        itemListElement.push({
          '@type': 'ListItem',
          position: i + 2,
          name: i === segs.length - 1 ? (fm.shortTitle || fm.brandName || fm.title || s) : s,
          item: `${baseUrl}${acc}/`,
        });
      });
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement,
      });
    }

    if (Array.isArray(fm.faqs) && fm.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: fm.faqs.map((faq: { q: string; a: string }) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      });
    }

    head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
    ]);

    return head;
  },

  transformPageData(pageData) {
    // Ensure clean frontmatter title for <title>
    const fm = pageData.frontmatter || {};
    if (fm.seoTitle) {
      pageData.title = fm.seoTitle;
    }
  },

  vite: {
    plugins: [
      {
        name: 'ff-client-chunks',
        config(_cfg, env) {
          if (!env.isSsrBuild) {
            return {
              build: {
                rollupOptions: {
                  output: {
                    manualChunks(id: string) {
                      if (id.includes('/data/plans.json')) return 'data-plans';
                      if (id.includes('/data/brands.json')) return 'data-brands';
                      if (
                        id.includes('/data/ai-tools.json') ||
                        id.includes('/data/short-drama-tools.json') ||
                        id.includes('/data/resources.json')
                      ) {
                        return 'data-creator';
                      }
                      if (id.includes('/data/clients.json')) return 'data-clients';
                    },
                  },
                },
              },
            };
          }
        },
      },
    ],
  },
});
