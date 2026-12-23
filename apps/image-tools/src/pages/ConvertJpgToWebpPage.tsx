import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import { convertImageFormat } from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/convert-jpg-to-webp')!;

export function ConvertJpgToWebpPage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(85);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    size: number;
    dimensions: string;
    filename: string;
  } | null>(null);
  const { url: previewUrl, setFromBlob } = useObjectUrl();

  const runConvert = async (targetFile: File, q: number) => {
    setIsProcessing(true);
    setError(null);
    try {
      const res = await convertImageFormat(targetFile, {
        outputFormat: 'image/webp',
        quality: q / 100,
      });
      setFromBlob(res.blob);
      setResultMeta({
        size: res.blob.size,
        dimensions: `${res.width} × ${res.height} px`,
        filename: buildOutputFilename(targetFile.name, 'webp', 'webp'),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFile = (selected: File) => {
    setFile(selected);
    void runConvert(selected, quality);
  };

  const reset = () => {
    setFile(null);
    setResultMeta(null);
    setFromBlob(null);
    setError(null);
  };

  return (
    <ToolPageShell
      h1="JPG to WebP Converter"
      subtitle="Convert JPG and JPEG photos into modern, lightweight WebP images in your browser."
      instructions={[
        'Select a JPG or JPEG image from your device.',
        'Choose your preferred WebP quality level (85% is recommended).',
        'Download your converted .webp file instantly.',
      ]}
      supportedFormats="JPG / JPEG input → WebP output (up to 25 MB)"
      limitations={[
        'WebP is supported by all modern browsers, though very old image editors may require JPG.',
        'File conversion runs locally using your browser’s Canvas encoder.',
      ]}
      faqs={routeMeta.faqs ?? []}
      relatedTools={[
        {
          title: 'PNG to JPG Converter',
          description: 'Convert transparent PNGs to universally compatible JPGs.',
          href: '/png-to-jpg',
        },
        {
          title: 'Image Compressor',
          description: 'Fine-tune file size across JPG, PNG, and WebP.',
          href: '/compress-image',
        },
      ]}
      renderLink={(href, children, className) => (
        <Link to={href} className={className}>
          {children}
        </Link>
      )}
    >
      {!file ? (
        <Dropzone
          accept="image/jpeg"
          allowedMimeTypes={['image/jpeg']}
          label="Drop your JPG/JPEG image here, or click to browse"
          onFileSelected={handleFile}
        />
      ) : (
        <div className="space-y-5">
          <div>
            <label htmlFor="webp-quality" className="block text-sm font-semibold text-slate-700">
              WebP Quality: {quality}%
            </label>
            <input
              id="webp-quality"
              type="range"
              min={20}
              max={95}
              value={quality}
              onChange={(e) => setQuality(Number(e.target.value))}
              className="mt-2 w-full accent-indigo-600"
            />
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void runConvert(file, quality)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {isProcessing ? 'Converting...' : 'Convert to WebP'}
          </button>

          {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

          {previewUrl && resultMeta && (
            <ResultCard
              originalSize={file.size}
              processedSize={resultMeta.size}
              dimensions={resultMeta.dimensions}
              previewUrl={previewUrl}
              downloadFilename={resultMeta.filename}
              onReset={reset}
            />
          )}
        </div>
      )}
    </ToolPageShell>
  );
}
