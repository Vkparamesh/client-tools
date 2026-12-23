import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import { decodeImage, resizeImage } from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/resize-image')!;

export function ResizeImagePage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number } | null>(null);
  const [width, setWidth] = useState<number>(800);
  const [height, setHeight] = useState<number>(600);
  const [lockRatio, setLockRatio] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    size: number;
    dimensions: string;
    filename: string;
  } | null>(null);
  const { url: previewUrl, setFromBlob } = useObjectUrl();

  const handleFile = async (selected: File) => {
    setError(null);
    try {
      const bitmap = await decodeImage(selected);
      const w = bitmap.width;
      const h = bitmap.height;
      bitmap.close();
      setFile(selected);
      setOrigDims({ w, h });
      setWidth(w);
      setHeight(h);
      setResultMeta(null);
      setFromBlob(null);
    } catch {
      setError('Could not read image dimensions.');
    }
  };

  const onWidthChange = (nextW: number) => {
    setWidth(nextW);
    if (lockRatio && origDims && origDims.w > 0) {
      setHeight(Math.max(1, Math.round((nextW / origDims.w) * origDims.h)));
    }
  };

  const onHeightChange = (nextH: number) => {
    setHeight(nextH);
    if (lockRatio && origDims && origDims.h > 0) {
      setWidth(Math.max(1, Math.round((nextH / origDims.h) * origDims.w)));
    }
  };

  const runResize = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    try {
      const res = await resizeImage(file, { width, height });
      setFromBlob(res.blob);
      setResultMeta({
        size: res.blob.size,
        dimensions: `${res.width} × ${res.height} px`,
        filename: buildOutputFilename(file.name, `${res.width}x${res.height}`, res.extension),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Resize failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setFile(null);
    setOrigDims(null);
    setResultMeta(null);
    setFromBlob(null);
    setError(null);
  };

  return (
    <ToolPageShell
      h1="Free Online Image Resizer"
      subtitle="Resize JPG, PNG, and WebP images to exact pixel dimensions directly in your browser."
      instructions={[
        'Upload your image from your computer or phone.',
        'Enter your desired width and height in pixels (or toggle aspect-ratio lock).',
        'Click "Resize Image" to generate the resized file locally.',
        'Download the result immediately.',
      ]}
      supportedFormats="JPG / JPEG, PNG, WebP (up to 25 MB)"
      limitations={[
        'Upscaling far beyond original dimensions can make images appear blurry.',
        'Maximum recommended output dimension is 8000 × 8000 px.',
      ]}
      faqs={routeMeta.faqs ?? []}
      relatedTools={[
        {
          title: 'Image Compressor',
          description: 'Reduce file size further after resizing.',
          href: '/compress-image',
        },
        {
          title: 'Image Cropper',
          description: 'Trim edges or change framing before resizing.',
          href: '/crop-image',
        },
      ]}
      renderLink={(href, children, className) => (
        <Link to={href} className={className}>
          {children}
        </Link>
      )}
    >
      {!file ? (
        <Dropzone onFileSelected={(f) => void handleFile(f)} />
      ) : (
        <div className="space-y-5">
          {origDims && (
            <p className="text-xs text-slate-500">
              Original size: {origDims.w} × {origDims.h} px
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="resize-w" className="block text-sm font-semibold text-slate-700">
                Width (px)
              </label>
              <input
                id="resize-w"
                type="number"
                min={1}
                max={8000}
                value={width}
                onChange={(e) => onWidthChange(Math.max(1, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="resize-h" className="block text-sm font-semibold text-slate-700">
                Height (px)
              </label>
              <input
                id="resize-h"
                type="number"
                min={1}
                max={8000}
                value={height}
                onChange={(e) => onHeightChange(Math.max(1, Number(e.target.value)))}
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={lockRatio}
              onChange={(e) => setLockRatio(e.target.checked)}
              className="rounded border-slate-300 accent-indigo-600"
            />
            Lock aspect ratio
          </label>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => void runResize()}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
            >
              {isProcessing ? 'Resizing...' : 'Resize Image'}
            </button>
          </div>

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
