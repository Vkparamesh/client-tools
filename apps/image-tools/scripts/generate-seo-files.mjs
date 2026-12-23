import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

const SITE_URL = 'https://pixlocal-98k.pages.dev';

const ROUTES = [
  {
    path: '/',
    priority: '1.0',
    title: 'PixLocal — Free Browser-Based Image Tools (Private & Fast)',
    description:
      'Compress, resize, convert, and crop JPG, PNG, and WebP images 100% locally in your browser. Fast, free, and no file uploads.',
  },
  {
    path: '/compress-image',
    priority: '0.9',
    title: 'Free Image Compressor — Reduce JPG, PNG & WebP Size Locally | PixLocal',
    description:
      'Compress JPG, PNG, and WebP images directly in your browser without uploading files. Adjust quality, preview savings, and download instantly.',
  },
  {
    path: '/resize-image',
    priority: '0.9',
    title: 'Free Image Resizer — Resize Photos by Pixels & Aspect Ratio | PixLocal',
    description:
      'Resize JPG, PNG, and WebP images to exact pixel dimensions or social media presets in your browser. Fast, free, and private.',
  },
  {
    path: '/convert-jpg-to-webp',
    priority: '0.9',
    title: 'JPG to WebP Converter — Free Online Browser Tool | PixLocal',
    description:
      'Convert JPG and JPEG images to modern WebP format in your browser for faster websites and smaller file sizes. No uploads required.',
  },
  {
    path: '/png-to-jpg',
    priority: '0.9',
    title: 'PNG to JPG Converter — Free Online Browser Tool | PixLocal',
    description:
      'Convert PNG images to JPG locally in your browser with customizable background fill for transparent areas and quality control.',
  },
  {
    path: '/crop-image',
    priority: '0.9',
    title: 'Free Image Cropper — Crop Photos to Exact Pixels or Ratios | PixLocal',
    description:
      'Crop JPG, PNG, and WebP images directly in your browser using custom pixel coordinates or aspect ratio presets.',
  },
  {
    path: '/compress-image-to-50kb',
    priority: '0.9',
    title: 'Compress Image to 50KB, 20KB or 100KB Online Free | PixLocal',
    description:
      'Reduce JPG, PNG, or WebP image file size to an exact KB target (20KB, 50KB, 100KB, 200KB) locally in your browser for exam and job portals.',
  },
  {
    path: '/passport-photo-resizer',
    priority: '0.9',
    title: 'Free Passport & Exam Photo Resizer (India, US, UK, SSC/UPSC) | PixLocal',
    description:
      'Resize photos to official passport, visa, and exam portal dimensions (India 35x45mm, US 2x2 inch, SSC/UPSC) with optional KB limit in your browser.',
  },
  {
    path: '/social-media-image-resizer',
    priority: '0.9',
    title: 'Free Social Media Image Resizer — YouTube, Instagram & LinkedIn | PixLocal',
    description:
      'Resize images for YouTube thumbnails (1280x720), Instagram posts (1080x1080), Stories (1080x1920), and LinkedIn banners locally in your browser.',
  },
  {
    path: '/about',
    priority: '0.5',
    title: 'About Us | PixLocal',
    description:
      'Learn how PixLocal provides fast, free, browser-based image utilities with local file processing.',
  },
  {
    path: '/contact',
    priority: '0.5',
    title: 'Contact Us | PixLocal',
    description: 'Get in touch with the PixLocal team for support, feedback, or bug reports.',
  },
  {
    path: '/privacy-policy',
    priority: '0.5',
    title: 'Privacy Policy | PixLocal',
    description:
      'Read PixLocal’s privacy policy explaining local browser file processing, analytics, and advertising.',
  },
  {
    path: '/terms',
    priority: '0.5',
    title: 'Terms of Service | PixLocal',
    description: 'Terms of Service for using PixLocal free browser-based image tools.',
  },
];

const template = fs.readFileSync(templatePath, 'utf-8');

for (const route of ROUTES) {
  const canonical = `${SITE_URL}${route.path === '/' ? '' : route.path}`;
  const headTags = [
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${route.title}" />`,
    `<meta property="og:description" content="${route.description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
  ].join('\n    ');

  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${route.description}" />`
    )
    .replace('<!--__SEO_HEAD__-->', headTags);

  if (route.path === '/') {
    fs.writeFileSync(templatePath, html, 'utf-8');
  } else {
    const dir = path.join(distDir, route.path.slice(1));
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), html, 'utf-8');
  }
}

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <changefreq>weekly</changefreq>
    <priority>${r.priority}</priority>
  </url>`
).join('\n')}
</urlset>
`;

fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
console.log(`Generated ${ROUTES.length} static SEO HTML pages and sitemap.xml`);
