import { useEffect } from 'react';
import { buildToolJsonLd } from '@client-tools/seo';
import { SITE_NAME, SITE_URL, type RouteMeta } from '../data/routes';

export function usePageSeo(meta: RouteMeta) {
  useEffect(() => {
    document.title = meta.title;

    const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '' : meta.path}`;
    setMeta('meta[name="description"]', 'name', 'description', meta.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingJsonLd = document.getElementById('pixlocal-jsonld');
    if (existingJsonLd) existingJsonLd.remove();

    const schemas = buildToolJsonLd({
      title: meta.title,
      description: meta.description,
      canonicalPath: meta.path,
      siteUrl: SITE_URL,
      siteName: SITE_NAME,
      toolName: meta.toolName,
      faqs: meta.faqs,
    });

    if (schemas.length > 0) {
      const script = document.createElement('script');
      script.id = 'pixlocal-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(schemas);
      document.head.appendChild(script);
    }
  }, [meta]);
}
