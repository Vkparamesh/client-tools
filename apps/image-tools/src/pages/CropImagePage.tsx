import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import { cropImage, decodeImage } from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/crop-image')!;

export function CropImagePage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number } | null>(null);
  const [cropX, setCropX] = useState(0);
  const [cropY, setCropY] = useState(0);
  const [cropW, setCropW] = useState(400);
  const [cropH, setCropH] = useState(400);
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
      setCropX(0);
      setCropY(0);
      setCropW(w);
      setCropH(h);
      setResultMeta(null);
      setFromBlob(null);
    } catch {
      setError('Could not load image dimensions.');
    }
  };

  const applyAspectPreset = (ratioW: number, ratioH: number) => {
    if (!origDims) return;
    const maxW = origDims.w;
    const maxH = origDims.h;
    let targetW = maxW;
    let targetH = Math.round((targetW * ratioH) / ratioW);
    if (targetH > maxH) {
      targetH = maxH;
      targetW = Math.round((targetH * ratioW) / ratioH);
    }
    setCropX(Math.floor((maxW - targetW) / 2));
    setCropY(Math.floor((maxH - targetH) / 2));
    setCropW(targetW);
    setCropH(targetH);
  };

  const runCrop = async () => {
    if (!file) return;
    setIsProcessing(true);
    setError(null);
    try {
      const res = await cropImage(file, { x: cropX, y: cropY, width: cropW, height: cropH });
      setFromBlob(res.blob);
      setResultMeta({
        size: res.blob.size,
        dimensions: `${res.width} × ${res.height} px`,
        filename: buildOutputFilename(file.name, 'cropped', res.extension),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Crop failed.');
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
      h1="Free Online Image Cropper"
      subtitle="Crop JPG, PNG, and WebP images to exact pixel bounds or centered aspect ratios."
      instructions={[
        'Drop or select an image file.',
        'Choose a centered preset (1:1 Square, 16:9, 4:3) or enter custom X, Y, Width, and Height.',
        'Click "Crop Image" and download your trimmed photo.',
      ]}
      supportedFormats="JPG / JPEG, PNG, WebP (up to 25 MB)"
      limitations={[
        'Crop bounds are automatically clamped to the original image dimensions.',
        'Processing occurs locally in your browser without server uploads.',
      ]}
      faqs={routeMeta.faqs ?? []}
      relatedTools={[
        {
          title: 'Image Resizer',
          description: 'Scale your cropped image to exact target dimensions.',
          href: '/resize-image',
        },
        {
          title: 'Image Compressor',
          description: 'Reduce file size after cropping.',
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
        <Dropzone onFileSelected={(f) => void handleFile(f)} />
      ) : (
        <div className="space-y-5">
          {origDims && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-500">
                Original: {origDims.w} × {origDims.h} px
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => applyAspectPreset(1, 1)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Center 1:1
                </button>
                <button
                  type="button"
                  onClick={() => applyAspectPreset(16, 9)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Center 16:9
                </button>
                <button
                  type="button"
                  onClick={() => applyAspectPreset(4, 3)}
                  className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100"
                >
                  Center 4:3
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label htmlFor="crop-x" className="block text-xs font-semibold text-slate-700">
                X (px)
              </label>
              <input
                id="crop-x"
                type="number"
                min={0}
                value={cropX}
                onChange={(e) => setCropX(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="crop-y" className="block text-xs font-semibold text-slate-700">
                Y (px)
              </label>
              <input
                id="crop-y"
                type="number"
                min={0}
                value={cropY}
                onChange={(e) => setCropY(Math.max(0, Number(e.target.value)))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="crop-w" className="block text-xs font-semibold text-slate-700">
                Width (px)
              </label>
              <input
                id="crop-w"
                type="number"
                min={1}
                value={cropW}
                onChange={(e) => setCropW(Math.max(1, Number(e.target.value)))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label htmlFor="crop-h" className="block text-xs font-semibold text-slate-700">
                Height (px)
              </label>
              <input
                id="crop-h"
                type="number"
                min={1}
                value={cropH}
                onChange={(e) => setCropH(Math.max(1, Number(e.target.value)))}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void runCrop()}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {isProcessing ? 'Cropping...' : 'Crop Image'}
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
