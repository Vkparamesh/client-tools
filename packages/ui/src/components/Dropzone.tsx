import React, { useRef, useState } from 'react';
import { validateImageFile } from '@client-tools/core';

interface DropzoneProps {
  accept?: string;
  allowedMimeTypes?: readonly string[];
  onFileSelected: (file: File) => void;
  label?: string;
  helperText?: string;
}

export function Dropzone({
  accept = 'image/jpeg,image/png,image/webp',
  allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'],
  onFileSelected,
  label = 'Drop your image here, or click to browse',
  helperText = 'Processed locally in your browser. Files are never uploaded to our servers.',
}: DropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    const validation = validateImageFile(file, allowedMimeTypes);
    if (!validation.valid) {
      setError(validation.error ?? 'Invalid file');
      return;
    }
    setError(null);
    onFileSelected(file);
  };

  return (
    <div className="w-full">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
          isDragging
            ? 'border-indigo-500 bg-indigo-50/70'
            : 'border-slate-300 bg-slate-50/50 hover:border-indigo-400 hover:bg-slate-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <div className="mb-3 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          100% Client-Side
        </div>
        <p className="text-base font-semibold text-slate-800">{label}</p>
        <p className="mt-1 max-w-md text-xs text-slate-500">{helperText}</p>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}
