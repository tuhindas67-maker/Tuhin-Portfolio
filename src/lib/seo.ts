import { CONTACT_DETAILS } from '../content/contact';
import { AMAZON_AUTHOR_STORE } from '../content/publications';
import { SITE_META, SITE_URL } from '../content/site';

interface SeoMeta {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'book';
  jsonLd?: Record<string, unknown>;
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function applySeo({ title, description, path, type = 'website', jsonLd }: SeoMeta) {
  document.title = title;

  setMetaTag('meta[name="description"]', 'name', 'description', description);
  setMetaTag('meta[name="robots"]', 'name', 'robots', 'index, follow');
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', type);
  setMetaTag('meta[property="og:locale"]', 'property', 'og:locale', 'en_US');
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_META.brandName);
  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  const normalizedPath = path === '/' ? '/' : path;
  const origin = typeof window !== 'undefined' ? window.location.origin : SITE_URL;
  const canonicalUrl = `${origin}${normalizedPath}`;

  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[name="twitter:url"]', 'name', 'twitter:url', canonicalUrl);

  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);

  const scriptEl = document.getElementById('site-jsonld');
  const sameAs = [
    AMAZON_AUTHOR_STORE.url,
    ...CONTACT_DETAILS.profiles.map((profile) => profile.href),
  ];

  const structuredData =
    jsonLd ?? {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_META.brandName,
          alternateName: SITE_META.fullTitle,
          url: SITE_URL,
          inLanguage: ['en', 'bn'],
        },
        {
          '@type': 'Person',
          name: SITE_META.owner,
          alternateName: SITE_META.brandName,
          url: SITE_URL,
          ...(CONTACT_DETAILS.email ? { email: `mailto:${CONTACT_DETAILS.email}` } : {}),
          description:
            'Mechanical engineer, Bengali and English writer, published author, teacher, founder of O⁶ Atelier, and psychology and philosophy enthusiast.',
          sameAs,
        },
      ],
    };

  if (scriptEl) {
    scriptEl.textContent = JSON.stringify(structuredData);
  }
}
