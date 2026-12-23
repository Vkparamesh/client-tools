import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import { decodeImage, resizeImage, type OutputImageFormat } from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/social-media-image-resizer')!;

interface SocialPreset {
  id: string;
  label: string;
  width: number;
  height: number;
  ratio: string;
}

const SOCIAL_PRESETS: SocialPreset[] = [
  {
    id: 'youtube-thumbnail',
    label: 'YouTube Thumbnail',
    width: 1280,
    height: 720,
    ratio: '16:9',
  },
  {
    id: 'instagram-post',
    label: 'Instagram Post',
    width: 1080,
    height: 1080,
    ratio: '1:1',
  },
  {
    id: 'instagram-portrait',
    label: 'Instagram Portrait',
    width: 1080,
    height: 1350,
    ratio: '4:5',
  },
  {
    id: 'instagram-story',
    label: 'Instagram Story',
    width: 1080,
    height: 1920,
    ratio: '9:16',
  },
  {
    id: 'linkedin-banner',
    label: 'LinkedIn Banner',
    width: 1584,
    height: 396,
    ratio: '4:1',
  },
];

export function SocialResizerPage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [origDims, setOrigDims] = useState<{ w: number; h: number } | null>(null);
  const [selectedPresetId, setSelectedPresetId] = useState<string>(SOCIAL_PRESETS[0].id);
  const [outputFormat, setOutputFormat] = useState<'auto' | OutputImageFormat>('auto');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    size: number;
    dimensions: string;
    filename: string;
  } | null>(null);
  const { url: previewUrl, setFromBlob } = useObjectUrl();

  const activePreset =
    SOCIAL_PRESETS.find((preset) => preset.id === selectedPresetId) ?? SOCIAL_PRESETS[0];

  const runPresetResize = async (
    targetFile: File,
    preset: SocialPreset,
    fmt: 'auto' | OutputImageFormat
  ) => {
    setIsProcessing(true);
    setError(null);
    try {
      const res = await resizeImage(targetFile, {
        width: preset.width,
        height: preset.height,
        quality: 0.9,
        outputFormat: fmt === 'auto' ? undefined : fmt,
      });
      setFromBlob(res.blob);
      setResultMeta({
        size: res.blob.size,
        dimensions: `${res.width} × ${res.height} px`,
        filename: buildOutputFilename(
          targetFile.name,
          `${preset.id}-${preset.width}x${preset.height}`,
          res.extension
        ),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resize image.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFile = async (selected: File) => {
    setError(null);
    try {
      const bitmap = await decodeImage(selected);
      const w = bitmap.width;
      const h = bitmap.height;
      bitmap.close();
      setFile(selected);
      setOrigDims({ w, h });
      await runPresetResize(selected, activePreset, outputFormat);
    } catch {
      setError('Could not read image dimensions.');
    }
  };

  const handlePresetSelect = (preset: SocialPreset) => {
    setSelectedPresetId(preset.id);
    if (file) {
      void runPresetResize(file, preset, outputFormat);
    }
  };

  const handleFormatChange = (nextFormat: 'auto' | OutputImageFormat) => {
    setOutputFormat(nextFormat);
    if (file) {
      void runPresetResize(file, activePreset, nextFormat);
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
      h1="Free Social Media Image Resizer"
      subtitle="Resize photos to exact YouTube, Instagram, and LinkedIn dimensions locally in your browser."
      instructions={[
        'Drop or select a JPG, PNG, or WebP image (up to 25 MB).',
        'Pick a platform preset such as YouTube Thumbnail, Instagram Post, Portrait, Story, or LinkedIn Banner.',
        'Optionally choose an output format (Auto keeps your original format).',
        'Preview the resized dimensions and click "Download Image" to save.',
      ]}
      supportedFormats="JPG / JPEG, PNG, WebP (up to 25 MB)"
      limitations={[
        'Preset resizing scales directly to the target pixel dimensions; if your source photo has a very different aspect ratio, crop it first to avoid stretching.',
        'Animated GIFs and SVG files are not supported.',
        'EXIF metadata is stripped during browser canvas re-encoding.',
      ]}
      faqs={routeMeta?.faqs ?? []}
      relatedTools={[
        {
          title: 'Image Cropper',
          description: 'Trim your photo to 1:1, 16:9, or custom bounds before resizing for social media.',
          href: '/crop-image',
        },
        {
          title: 'Image Resizer',
          description: 'Enter custom pixel widths and heights with optional aspect-ratio lock.',
          href: '/resize-image',
        },
        {
          title: 'Image Compressor',
          description: 'Reduce file size further to meet strict platform upload limits.',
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
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700">Choose a Social Preset</p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SOCIAL_PRESETS.map((preset) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetSelect(preset)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{preset.label}</div>
                    <div className="text-xs text-slate-500">
                      {preset.width} × {preset.height} px ({preset.ratio})
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <Dropzone onFileSelected={(f) => void handleFile(f)} />
        </div>
      ) : (
        <div className="space-y-5">
          {origDims && (
            <p className="text-xs text-slate-500">
              Original size: {origDims.w} × {origDims.h} px
            </p>
          )}

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-700">Social Media Preset</p>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {SOCIAL_PRESETS.map((preset) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    disabled={isProcessing}
                    onClick={() => handlePresetSelect(preset)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition disabled:opacity-50 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-950'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="text-sm font-semibold">{preset.label}</div>
                    <div className="text-xs text-slate-500">
                      {preset.width} × {preset.height} px ({preset.ratio})
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="social-format-select" className="block text-sm font-semibold text-slate-700">
                Output Format
              </label>
              <select
                id="social-format-select"
                value={outputFormat}
                onChange={(e) => handleFormatChange(e.target.value as 'auto' | OutputImageFormat)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
              >
                <option value="auto">Auto (Keep Original Format)</option>
                <option value="image/jpeg">JPG / JPEG</option>
                <option value="image/png">PNG</option>
                <option value="image/webp">WebP</option>
              </select>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void runPresetResize(file, activePreset, outputFormat)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {isProcessing
              ? 'Resizing...'
              : `Resize to ${activePreset.width} × ${activePreset.height}`}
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
