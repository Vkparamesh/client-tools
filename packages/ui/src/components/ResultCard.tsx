import React from 'react';
import { computeSavingsPercent, formatBytes } from '@client-tools/core';

interface ResultCardProps {
  originalSize: number;
  processedSize: number;
  dimensions: string;
  previewUrl: string;
  downloadFilename: string;
  onReset: () => void;
}

export function ResultCard({
  originalSize,
  processedSize,
  dimensions,
  previewUrl,
  downloadFilename,
  onReset,
}: ResultCardProps) {
  const savings = computeSavingsPercent(originalSize, processedSize);

  return (
    <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={previewUrl}
            alt="Processed preview"
            className="h-20 w-20 rounded-lg border border-slate-200 bg-white object-contain"
          />
          <div>
            <p className="text-sm font-semibold text-slate-900">Ready to download</p>
            <p className="mt-0.5 text-xs text-slate-600">
              {formatBytes(originalSize)} →{' '}
              <span className="font-semibold text-slate-900">{formatBytes(processedSize)}</span>
              {savings > 0 && (
                <span className="ml-2 rounded-full bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-700">
                  -{savings}%
                </span>
              )}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">Dimensions: {dimensions}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={previewUrl}
            download={downloadFilename}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            Download Image
          </a>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Process Another
          </button>
        </div>
      </div>
    </div>
  );
}
