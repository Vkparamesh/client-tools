import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import { compressImage, type OutputImageFormat } from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/compress-image')!;

export function CompressImagePage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState<number>(80);
  const [outputFormat, setOutputFormat] = useState<'auto' | OutputImageFormat>('auto');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    size: number;
    dimensions: string;
    filename: string;
  } | null>(null);
  const { url: previewUrl, setFromBlob } = useObjectUrl();

  const runCompression = async (targetFile: File, q: number, fmt: 'auto' | OutputImageFormat) => {
    setIsProcessing(true);
    setError(null);
    try {
      const res = await compressImage(targetFile, {
        quality: q / 100,
        outputFormat: fmt === 'auto' ? undefined : fmt,
      });
      setFromBlob(res.blob);
      setResultMeta({
        size: res.blob.size,
        dimensions: `${res.width} × ${res.height} px`,
        filename: buildOutputFilename(targetFile.name, 'compressed', res.extension),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Compression failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFile = (selected: File) => {
    setFile(selected);
    void runCompression(selected, quality, outputFormat);
  };

  const reset = () => {
    setFile(null);
    setResultMeta(null);
    setFromBlob(null);
    setError(null);
  };

  return (
    <ToolPageShell
      h1="Free Online Image Compressor"
      subtitle="Shrink JPG, PNG, and WebP file sizes right inside your browser—zero server uploads."
      instructions={[
        'Drop or select a JPG, PNG, or WebP image (up to 25 MB).',
        'Adjust the compression quality slider (75–85% is ideal for web).',
        'Optionally choose an output format (WebP gives the smallest files).',
        'Click "Download Image" to save the compressed file.',
      ]}
      supportedFormats="JPG / JPEG, PNG, WebP (up to 25 MB)"
      limitations={[
        'Animated GIFs and SVG vectors are not supported.',
        'Very high-resolution images (over 8000 px) may be limited by device memory.',
        'EXIF metadata is stripped during browser canvas re-encoding.',
      ]}
      faqs={routeMeta.faqs ?? []}
      relatedTools={[
        {
          title: 'Image Resizer',
          description: 'Scale down pixel dimensions before compressing for even smaller files.',
          href: '/resize-image',
        },
        {
          title: 'JPG to WebP Converter',
          description: 'Convert JPEGs to WebP for 25–35% smaller web images.',
          href: '/convert-jpg-to-webp',
        },
      ]}
      renderLink={(href, children, className) => (
        <Link to={href} className={className}>
          {children}
        </Link>
      )}
    >
      {!file ? (
        <Dropzone onFileSelected={handleFile} />
      ) : (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="quality-range" className="block text-sm font-semibold text-slate-700">
                Quality: {quality}%
              </label>
              <input
                id="quality-range"
                type="range"
                min={10}
                max={95}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <label htmlFor="format-select" className="block text-sm font-semibold text-slate-700">
                Output Format
              </label>
              <select
                id="format-select"
                value={outputFormat}
                onChange={(e) => setOutputFormat(e.target.value as 'auto' | OutputImageFormat)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
              >
                <option value="auto">Auto (Best Compression)</option>
                <option value="image/webp">WebP (Smallest)</option>
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG (Lossless)</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void runCompression(file, quality, outputFormat)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {isProcessing ? 'Compressing...' : 'Apply Compression'}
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
