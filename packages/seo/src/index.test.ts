import { describe, expect, it } from 'vitest';
import { buildToolJsonLd, generateSitemapXml } from './index';

describe('buildToolJsonLd', () => {
  it('generates SoftwareApplication and FAQPage schemas', () => {
    const schemas = buildToolJsonLd({
      title: 'Test Tool',
      description: 'Test description',
      canonicalPath: '/compress-image',
      siteUrl: 'https://pixlocal.pages.dev',
      siteName: 'PixLocal',
      toolName: 'Image Compressor',
      faqs: [{ question: 'Is it free?', answer: 'Yes.' }],
    });

    expect(schemas).toHaveLength(2);
    expect(schemas[0]['@type']).toBe('SoftwareApplication');
    expect(schemas[1]['@type']).toBe('FAQPage');
  });
});

describe('generateSitemapXml', () => {
  it('generates valid urlset XML', () => {
    const xml = generateSitemapXml('https://pixlocal.pages.dev', [
      { path: '/', priority: 1.0 },
      { path: '/compress-image', priority: 0.9 },
    ]);
    expect(xml).toContain('<loc>https://pixlocal.pages.dev/</loc>');
    expect(xml).toContain('<loc>https://pixlocal.pages.dev/compress-image</loc>');
  });
});
