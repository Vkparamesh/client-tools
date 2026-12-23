import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildOutputFilename } from '@client-tools/core';
import { convertImageFormat } from '@client-tools/image-engine';
import { Dropzone, ResultCard, ToolPageShell } from '@client-tools/ui';
import { TOOL_ROUTES } from '../data/routes';
import { useObjectUrl } from '../hooks/useObjectUrl';
import { usePageSeo } from '../hooks/usePageSeo';

const routeMeta = TOOL_ROUTES.find((r) => r.path === '/png-to-jpg')!;

export function PngToJpgPage() {
  usePageSeo(routeMeta);
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(90);
  const [bgColor, setBgColor] = useState('#ffffff');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resultMeta, setResultMeta] = useState<{
    size: number;
    dimensions: string;
    filename: string;
  } | null>(null);
  const { url: previewUrl, setFromBlob } = useObjectUrl();

  const runConvert = async (targetFile: File, q: number, bg: string) => {
    setIsProcessing(true);
    setError(null);
    try {
      const res = await convertImageFormat(targetFile, {
        outputFormat: 'image/jpeg',
        quality: q / 100,
        backgroundColor: bg,
      });
      setFromBlob(res.blob);
      setResultMeta({
        size: res.blob.size,
        dimensions: `${res.width} × ${res.height} px`,
        filename: buildOutputFilename(targetFile.name, 'converted', 'jpg'),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Conversion failed.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFile = (selected: File) => {
    setFile(selected);
    void runConvert(selected, quality, bgColor);
  };

  const reset = () => {
    setFile(null);
    setResultMeta(null);
    setFromBlob(null);
    setError(null);
  };

  return (
    <ToolPageShell
      h1="PNG to JPG Converter"
      subtitle="Convert PNG screenshots and graphics into compact JPG files directly in your browser."
      instructions={[
        'Select a PNG file from your device.',
        'Pick a background color for any transparent regions (white is standard).',
        'Adjust JPG quality and click "Convert to JPG", then download.',
      ]}
      supportedFormats="PNG input → JPG / JPEG output (up to 25 MB)"
      limitations={[
        'JPG does not support alpha transparency; transparent areas are filled with the selected background color.',
        'All conversion happens locally in your browser memory.',
      ]}
      faqs={routeMeta.faqs ?? []}
      relatedTools={[
        {
          title: 'JPG to WebP Converter',
          description: 'Convert JPGs to WebP for even smaller web assets.',
          href: '/convert-jpg-to-webp',
        },
        {
          title: 'Image Compressor',
          description: 'Further reduce the size of your JPG or PNG images.',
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
          accept="image/png"
          allowedMimeTypes={['image/png']}
          label="Drop your PNG image here, or click to browse"
          onFileSelected={handleFile}
        />
      ) : (
        <div className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="jpg-quality" className="block text-sm font-semibold text-slate-700">
                JPG Quality: {quality}%
              </label>
              <input
                id="jpg-quality"
                type="range"
                min={20}
                max={95}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="mt-2 w-full accent-indigo-600"
              />
            </div>

            <div>
              <label htmlFor="bg-color" className="block text-sm font-semibold text-slate-700">
                Transparency Fill Color
              </label>
              <div className="mt-2 flex items-center gap-3">
                <input
                  id="bg-color"
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="h-9 w-12 cursor-pointer rounded border border-slate-300"
                />
                <span className="text-xs font-mono text-slate-600">{bgColor}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={isProcessing}
            onClick={() => void runConvert(file, quality, bgColor)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {isProcessing ? 'Converting...' : 'Convert to JPG'}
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
