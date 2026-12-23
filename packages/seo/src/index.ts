export interface FaqItem {
  question: string;
  answer: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  siteUrl: string;
  siteName: string;
  ogType?: 'website' | 'article';
  faqs?: FaqItem[];
  toolName?: string;
}

/**
 * Generates JSON-LD structured data for a browser-based tool page.
 */
export function buildToolJsonLd(meta: PageSeoMeta): Record<string, unknown>[] {
  const fullUrl = `${meta.siteUrl.replace(/\/$/, '')}${meta.canonicalPath}`;
  const schemas: Record<string, unknown>[] = [];

  if (meta.toolName) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: meta.toolName,
      description: meta.description,
      url: fullUrl,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any (Web Browser)',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    });
  }

  if (meta.faqs && meta.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}

/**
 * Generates an XML sitemap string for static routes.
 */
export function generateSitemapXml(
  siteUrl: string,
  routes: Array<{ path: string; priority?: number; changefreq?: string }>
): string {
  const base = siteUrl.replace(/\/$/, '');
  const urls = routes
    .map(
      (r) => `  <url>
    <loc>${base}${r.path}</loc>
    <changefreq>${r.changefreq ?? 'weekly'}</changefreq>
    <priority>${(r.priority ?? 0.8).toFixed(1)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
