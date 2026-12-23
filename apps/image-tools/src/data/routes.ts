import type { FaqItem } from '@client-tools/seo';

export const SITE_NAME = 'PixLocal';
export const SITE_URL = 'https://pixlocal-98k.pages.dev';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  toolName?: string;
  shortName?: string;
  summary?: string;
  faqs?: FaqItem[];
}

export const TOOL_ROUTES: RouteMeta[] = [
  {
    path: '/compress-image',
    shortName: 'Image Compressor',
    toolName: 'Online Image Compressor',
    title: 'Free Image Compressor — Reduce JPG, PNG & WebP Size Locally | PixLocal',
    description:
      'Compress JPG, PNG, and WebP images directly in your browser without uploading files. Adjust quality, preview savings, and download instantly.',
    summary: 'Shrink image file sizes for websites, email, and forms while keeping visual clarity.',
    faqs: [
      {
        question: 'Are my images uploaded to a server when I compress them?',
        answer:
          'No. Compression runs locally inside your browser using the HTML5 Canvas API. Your image files never leave your device.',
      },
      {
        question: 'Why does compressing a PNG output WebP or allow format selection?',
        answer:
          'PNG is a lossless format, so re-encoding it as PNG rarely reduces file size. Switching to WebP or JPEG enables efficient lossy compression.',
      },
      {
        question: 'What quality setting should I use for websites?',
        answer:
          'A quality setting between 75% and 85% usually cuts file size by 50–75% with minimal visible difference.',
      },
    ],
  },
  {
    path: '/resize-image',
    shortName: 'Image Resizer',
    toolName: 'Online Image Resizer',
    title: 'Free Image Resizer — Resize Photos by Pixels & Aspect Ratio | PixLocal',
    description:
      'Resize JPG, PNG, and WebP images to exact pixel dimensions or social media presets in your browser. Fast, free, and private.',
    summary: 'Change image width and height in pixels with aspect-ratio lock and social presets.',
    faqs: [
      {
        question: 'Does resizing an image reduce its quality?',
        answer:
          'Downscaling (making an image smaller) preserves sharpness well. Upscaling beyond the original dimensions may introduce softness.',
      },
      {
        question: 'Can I keep the original aspect ratio?',
        answer:
          'Yes. Keep "Lock Aspect Ratio" enabled and enter either width or height—the other dimension updates automatically.',
      },
    ],
  },
  {
    path: '/convert-jpg-to-webp',
    shortName: 'JPG to WebP',
    toolName: 'JPG to WebP Converter',
    title: 'JPG to WebP Converter — Free Online Browser Tool | PixLocal',
    description:
      'Convert JPG and JPEG images to modern WebP format in your browser for faster websites and smaller file sizes. No uploads required.',
    summary: 'Convert heavy JPEG photos into lightweight WebP images for faster page loads.',
    faqs: [
      {
        question: 'Why convert JPG to WebP?',
        answer:
          'WebP typically produces 25–35% smaller files than JPG at comparable visual quality, helping improve Core Web Vitals and LCP.',
      },
      {
        question: 'Do all modern browsers support WebP?',
        answer:
          'Yes. Chrome, Edge, Firefox, and Safari all support WebP natively.',
      },
    ],
  },
  {
    path: '/png-to-jpg',
    shortName: 'PNG to JPG',
    toolName: 'PNG to JPG Converter',
    title: 'PNG to JPG Converter — Free Online Browser Tool | PixLocal',
    description:
      'Convert PNG images to JPG locally in your browser with customizable background fill for transparent areas and quality control.',
    summary: 'Turn large PNG screenshots or graphics into compact, universally compatible JPGs.',
    faqs: [
      {
        question: 'What happens to transparent areas when converting PNG to JPG?',
        answer:
          'JPG does not support transparency, so transparent pixels are filled with your chosen background color (white by default).',
      },
      {
        question: 'When should I convert PNG to JPG?',
        answer:
          'Convert photos or large screenshots to JPG when you need smaller file sizes and do not require a transparent background.',
      },
    ],
  },
  {
    path: '/crop-image',
    shortName: 'Image Cropper',
    toolName: 'Online Image Cropper',
    title: 'Free Image Cropper — Crop Photos to Exact Pixels or Ratios | PixLocal',
    description:
      'Crop JPG, PNG, and WebP images directly in your browser using custom pixel coordinates or aspect ratio presets.',
    summary: 'Trim unwanted edges or frame photos to 1:1, 16:9, 4:3, or custom pixel bounds.',
    faqs: [
      {
        question: 'Is cropping lossless?',
        answer:
          'Cropping trims the selected region cleanly. The output is re-encoded in your browser at high quality (92% default).',
      },
      {
        question: 'Can I crop sensitive documents safely?',
        answer:
          'Yes. All image decoding and cropping happens locally in your browser memory without uploading files to any server.',
      },
    ],
  },
  {
    path: '/compress-image-to-50kb',
    shortName: 'Compress to KB',
    toolName: 'Exact KB Image Compressor',
    title: 'Compress Image to 50KB, 20KB or 100KB Online Free | PixLocal',
    description:
      'Reduce JPG, PNG, or WebP image file size to an exact KB target (20KB, 50KB, 100KB, 200KB) locally in your browser for exam and job portals.',
    summary: 'Hit exact file-size limits like 20KB, 50KB, or 100KB for online forms and portals.',
    faqs: [
      {
        question: 'How does exact KB compression work?',
        answer:
          'PixLocal runs a fast binary search over encoding quality (and gentle downscaling if needed) inside your browser until the output fits under your target KB.',
      },
      {
        question: 'Are my application photos uploaded?',
        answer:
          'No. Everything is processed locally on your device with zero server uploads.',
      },
    ],
  },
  {
    path: '/passport-photo-resizer',
    shortName: 'Passport Resizer',
    toolName: 'Passport & Exam Photo Resizer',
    title: 'Free Passport & Exam Photo Resizer (India, US, UK, SSC/UPSC) | PixLocal',
    description:
      'Resize photos to official passport, visa, and exam portal dimensions (India 35x45mm, US 2x2 inch, SSC/UPSC) with optional KB limit in your browser.',
    summary: 'Resize photos to official passport, visa, and exam portal sizes with optional KB caps.',
    faqs: [
      {
        question: 'Which passport and exam sizes are included?',
        answer:
          'Presets include India Passport/Visa (413x531 px), US 2x2 inch (600x600 px), UK/Schengen (413x531 px), and SSC/UPSC Exam Photo (200x230 px).',
      },
      {
        question: 'Can I also limit the output file size in KB?',
        answer:
          'Yes. You can enable an optional max KB target so your resized passport photo meets both pixel and file-size portal rules.',
      },
    ],
  },
  {
    path: '/social-media-image-resizer',
    shortName: 'Social Resizer',
    toolName: 'Social Media Image Resizer',
    title: 'Free Social Media Image Resizer — YouTube, Instagram & LinkedIn | PixLocal',
    description:
      'Resize images for YouTube thumbnails (1280x720), Instagram posts (1080x1080), Stories (1080x1920), and LinkedIn banners locally in your browser.',
    summary: 'One-click presets for YouTube thumbnails, Instagram posts/stories, and LinkedIn banners.',
    faqs: [
      {
        question: 'What social media presets are supported?',
        answer:
          'YouTube Thumbnail (1280x720), Instagram Post (1080x1080), Instagram Portrait (1080x1350), Instagram Story/Reel (1080x1920), and LinkedIn Banner (1584x396).',
      },
      {
        question: 'Does it add watermarks?',
        answer:
          'Never. All exports are clean, watermark-free, and processed locally.',
      },
    ],
  },
];

export const STATIC_ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'PixLocal — Free Browser-Based Image Tools (Private & Fast)',
    description:
      'Compress, resize, convert, and crop JPG, PNG, and WebP images 100% locally in your browser. Fast, free, and no file uploads.',
  },
  {
    path: '/about',
    title: 'About Us | PixLocal',
    description:
      'Learn how PixLocal provides fast, free, browser-based image utilities with local file processing.',
  },
  {
    path: '/contact',
    title: 'Contact Us | PixLocal',
    description: 'Get in touch with the PixLocal team for support, feedback, or bug reports.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | PixLocal',
    description:
      'Read PixLocal’s privacy policy explaining local browser file processing, analytics, and advertising.',
  },
  {
    path: '/terms',
    title: 'Terms of Service | PixLocal',
    description: 'Terms of Service for using PixLocal free browser-based image tools.',
  },
];

export const ALL_ROUTES: RouteMeta[] = [...STATIC_ROUTES, ...TOOL_ROUTES];
