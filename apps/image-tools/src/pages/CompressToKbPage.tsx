import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import { compressImageToTargetBytes, type OutputImageFormat } from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/compress-image-to-50kb')!;

const KB_PRESETS = [20, 50, 100, 200] as const;

export function CompressToKbPage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [targetKb, setTargetKb] = useState<number>(50);
  const [customKbInput, setCustomKbInput] = useState<string>('50');
  const [outputFormat, setOutputFormat] = useState<'auto' | OutputImageFormat>('auto');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    size: number;
    dimensions: string;
    filename: string;
    targetBytes: number;
  } | null>(null);
  const { url: previewUrl, setFromBlob } = useObjectUrl();

  const runCompression = async (
    targetFile: File,
    kb: number,
    fmt: 'auto' | OutputImageFormat
  ) => {
    if (!Number.isFinite(kb) || kb <= 0) {
      setError('Please enter a target size greater than 0 KB.');
      return;
    }

    const targetBytes = Math.round(kb * 1024);
    setIsProcessing(true);
    setError(null);

    try {
      const res = await compressImageToTargetBytes(targetFile, targetBytes, {
        outputFormat: fmt === 'auto' ? undefined : fmt,
      });
      setFromBlob(res.blob);
      setResultMeta({
        size: res.blob.size,
        dimensions: `${res.width} × ${res.height} px`,
        filename: buildOutputFilename(targetFile.name, `${Math.round(kb)}kb`, res.extension),
        targetBytes,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Compression failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFile = (selected: File) => {
    setFile(selected);
    void runCompression(selected, targetKb, outputFormat);
  };

  const handlePresetClick = (presetKb: number) => {
    setTargetKb(presetKb);
    setCustomKbInput(String(presetKb));
    if (file) {
      void runCompression(file, presetKb, outputFormat);
    }
  };

  const handleCustomKbChange = (value: string) => {
    setCustomKbInput(value);
    const parsed = Number(value);
    if (Number.isFinite(parsed) && parsed > 0) {
      setTargetKb(parsed);
    }
  };

  const reset = () => {
    setFile(null);
    setResultMeta(null);
    setFromBlob(null);
    setError(null);
  };

  return (
    <ToolPageShell
      h1="Compress Image to 50KB (or Exact KB Size)"
      subtitle="Shrink JPG, PNG, and WebP photos to 20KB, 50KB, 100KB, 200KB, or any custom KB target—100% locally in your browser."
      instructions={[
        'Drop or select a JPG, PNG, or WebP image (up to 25 MB).',
        'Choose a quick preset (20KB, 50KB, 100KB, 200KB) or type an exact custom KB limit.',
        'Optionally pick an output format—JPG is best for government/job portals, while WebP gives higher clarity at tiny sizes.',
        'Click "Compress to Target KB" if you changed settings, then download your file.',
      ]}
      supportedFormats="JPG / JPEG, PNG, WebP (up to 25 MB)"
      limitations={[
        'Lossless PNG cannot reliably hit small KB targets, so "Auto" encodes PNG inputs as compact JPGs.',
        'If quality reduction alone cannot reach a very small KB target, dimensions are gently scaled down to fit.',
        'Animated GIFs and SVG vectors are not supported, and EXIF metadata is stripped during encoding.',
      ]}
      faqs={routeMeta?.faqs ?? []}
      relatedTools={[
        {
          title: 'Image Compressor',
          description: 'Compress images by quality percentage with live file-size comparison.',
          href: '/compress-image',
        },
        {
          title: 'Image Resizer',
          description: 'Resize photos to exact pixel dimensions for IDs, forms, and social media.',
          href: '/resize-image',
        },
        {
          title: 'JPG to WebP Converter',
          description: 'Convert JPEGs to modern WebP for 25–35% smaller web images.',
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
          <div>
            <span className="block text-sm font-semibold text-slate-700">Target Size Presets</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {KB_PRESETS.map((preset) => {
                const isActive = Number(customKbInput) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handlePresetClick(preset)}
                    className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition disabled:opacity-50 ${
                      isActive
                        ? 'border-indigo-600 bg-indigo-600 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    {preset} KB
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="custom-kb-input" className="block text-sm font-semibold text-slate-700">
                Custom Target (KB)
              </label>
              <input
                id="custom-kb-input"
                type="number"
                min={1}
                max={25000}
                step={1}
                value={customKbInput}
                onChange={(e) => handleCustomKbChange(e.target.value)}
                placeholder="e.g. 50"
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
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
                <option value="auto">Auto (Best Fit for Target KB)</option>
                <option value="image/jpeg">JPG / JPEG (Portal Compatible)</option>
                <option value="image/webp">WebP (Highest Quality per KB)</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void runCompression(file, Number(customKbInput), outputFormat)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {isProcessing ? 'Compressing...' : `Compress to ${customKbInput || targetKb} KB`}
          </button>

          {error && <p className="text-sm font-medium text-rose-600">{error}</p>}

          {previewUrl && resultMeta && (
            <div className="space-y-3">
              {resultMeta.size > resultMeta.targetBytes && (
                <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
                  Minimum achievable size reached ({Math.ceil(resultMeta.size / 1024)} KB). Try a
                  slightly higher KB target or WebP output for better results.
                </p>
              )}
              <ResultCard
                originalSize={file.size}
                processedSize={resultMeta.size}
                dimensions={resultMeta.dimensions}
                previewUrl={previewUrl}
                downloadFilename={resultMeta.filename}
                onReset={reset}
              />
            </div>
          )}
        </div>
      )}
    </ToolPageShell>
  );
}
