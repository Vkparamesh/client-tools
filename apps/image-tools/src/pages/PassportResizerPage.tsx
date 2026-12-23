import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import {
  compressImageToTargetBytes,
  cropImage,
  decodeImage,
  resizeImage,
  type CropRect,
} from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/passport-photo-resizer')!;

interface PhotoPreset {
  id: string;
  label: string;
  width: number;
  height: number;
  note: string;
}

const PHOTO_PRESETS: readonly PhotoPreset[] = [
  {
    id: 'india-passport',
    label: 'India Passport (413 × 531 px)',
    width: 413,
    height: 531,
    note: '35 × 45 mm at 300 DPI',
  },
  {
    id: 'us-visa-passport',
    label: 'US Visa / Passport (600 × 600 px)',
    width: 600,
    height: 600,
    note: '2 × 2 in at 300 DPI',
  },
  {
    id: 'uk-schengen',
    label: 'UK / Schengen (413 × 531 px)',
    width: 413,
    height: 531,
    note: '35 × 45 mm at 300 DPI',
  },
  {
    id: 'ssc-upsc',
    label: 'SSC / UPSC Exam (200 × 230 px)',
    width: 200,
    height: 230,
    note: 'Standard Indian exam portal size',
  },
];

function computeCenteredCoverCrop(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number
): CropRect {
  const sourceRatio = sourceWidth / sourceHeight;
  const targetRatio = targetWidth / targetHeight;

  if (Math.abs(sourceRatio - targetRatio) < 0.001) {
    return { x: 0, y: 0, width: sourceWidth, height: sourceHeight };
  }

  if (sourceRatio > targetRatio) {
    const cropWidth = Math.max(1, Math.round(sourceHeight * targetRatio));
    return {
      x: Math.max(0, Math.round((sourceWidth - cropWidth) / 2)),
      y: 0,
      width: cropWidth,
      height: sourceHeight,
    };
  }

  const cropHeight = Math.max(1, Math.round(sourceWidth / targetRatio));
  return {
    x: 0,
    y: Math.max(0, Math.round((sourceHeight - cropHeight) / 2)),
    width: sourceWidth,
    height: cropHeight,
  };
}

export function PassportResizerPage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [presetId, setPresetId] = useState<string>(PHOTO_PRESETS[0].id);
  const [maxKbInput, setMaxKbInput] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    size: number;
    dimensions: string;
    filename: string;
  } | null>(null);
  const { url: previewUrl, setFromBlob } = useObjectUrl();

  const selectedPreset = PHOTO_PRESETS.find((p) => p.id === presetId) ?? PHOTO_PRESETS[0];

  const runPassportResize = async (targetFile: File, preset: PhotoPreset, maxKbRaw: string) => {
    setIsProcessing(true);
    setError(null);
    try {
      const trimmedKb = maxKbRaw.trim();
      let targetBytes: number | null = null;
      if (trimmedKb !== '') {
        const parsedKb = Number(trimmedKb);
        if (!Number.isFinite(parsedKb) || parsedKb <= 0) {
          throw new Error('Max file size (KB) must be a positive number.');
        }
        targetBytes = Math.round(parsedKb * 1024);
      }

      const bitmap = await decodeImage(targetFile);
      const sourceWidth = bitmap.width;
      const sourceHeight = bitmap.height;
      bitmap.close();

      const cropRect = computeCenteredCoverCrop(
        sourceWidth,
        sourceHeight,
        preset.width,
        preset.height
      );

      const cropped = await cropImage(targetFile, cropRect, {
        quality: 0.95,
        outputFormat: 'image/jpeg',
      });

      const croppedFile = new File([cropped.blob], targetFile.name, {
        type: cropped.mimeType,
      });

      let finalResult = await resizeImage(croppedFile, {
        width: preset.width,
        height: preset.height,
        quality: 0.92,
        outputFormat: 'image/jpeg',
      });

      if (targetBytes !== null && finalResult.blob.size > targetBytes) {
        const resizedFile = new File([finalResult.blob], targetFile.name, {
          type: finalResult.mimeType,
        });
        finalResult = await compressImageToTargetBytes(resizedFile, targetBytes, {
          outputFormat: 'image/jpeg',
        });
      }

      setFromBlob(finalResult.blob);
      setResultMeta({
        size: finalResult.blob.size,
        dimensions: `${finalResult.width} × ${finalResult.height} px`,
        filename: buildOutputFilename(targetFile.name, preset.id, finalResult.extension),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Passport photo resize failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFile = (selected: File) => {
    setFile(selected);
    void runPassportResize(selected, selectedPreset, maxKbInput);
  };

  const reset = () => {
    setFile(null);
    setResultMeta(null);
    setFromBlob(null);
    setError(null);
  };

  return (
    <ToolPageShell
      h1="Passport & Exam Photo Resizer"
      subtitle="Resize and center-crop photos for India Passport, US Visa, UK/Schengen, and SSC/UPSC exams in your browser—zero server uploads."
      instructions={[
        'Drop or select a portrait photo (JPG, PNG, or WebP up to 25 MB).',
        'Choose an official preset (India Passport, US Visa/Passport, UK/Schengen, or SSC/UPSC Exam).',
        'Optionally enter a maximum file size in KB (e.g., 50 KB for exam portals).',
        'Click "Generate Photo" if you change settings, then click "Download Image".',
      ]}
      supportedFormats="JPG / JPEG, PNG, WebP (up to 25 MB; outputs JPG)"
      limitations={[
        'Automatically center-crops your photo to match the preset aspect ratio without stretching; ensure your face is centered.',
        'Does not remove or replace photo backgrounds—upload a photo with the required plain background.',
        'Very low max KB targets may trigger slight downscaling if JPEG quality reduction alone cannot reach the size limit.',
        'EXIF metadata is stripped during browser canvas re-encoding.',
      ]}
      faqs={routeMeta?.faqs ?? []}
      relatedTools={[
        {
          title: 'Image Compressor',
          description: 'Shrink image file sizes further with a custom quality slider.',
          href: '/compress-image',
        },
        {
          title: 'Image Cropper',
          description: 'Manually crop your portrait framing before resizing.',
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
        <Dropzone onFileSelected={handleFile} />
      ) : (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="preset-select" className="block text-sm font-semibold text-slate-700">
                Photo Preset
              </label>
              <select
                id="preset-select"
                value={presetId}
                onChange={(e) => setPresetId(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
              >
                {PHOTO_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-xs text-slate-500">{selectedPreset.note}</p>
            </div>

            <div>
              <label htmlFor="max-kb-input" className="block text-sm font-semibold text-slate-700">
                Max File Size (KB, optional)
              </label>
              <input
                id="max-kb-input"
                type="number"
                min={5}
                max={5000}
                step={1}
                placeholder="e.g. 50 (leave blank for default)"
                value={maxKbInput}
                onChange={(e) => setMaxKbInput(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
              />
              <p className="mt-1 text-xs text-slate-500">
                Leave blank for 92% quality JPG, or set a limit (e.g. 20 or 50 KB).
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void runPassportResize(file, selectedPreset, maxKbInput)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {isProcessing ? 'Processing...' : 'Generate Photo'}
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
