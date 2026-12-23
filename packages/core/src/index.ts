export const DEFAULT_MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MB safe browser limit

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates that a selected file matches allowed MIME types and size limits.
 */
export function validateImageFile(
  file: Pick<File, 'type' | 'size' | 'name'>,
  allowedMimeTypes: readonly string[] = ['image/jpeg', 'image/png', 'image/webp'],
  maxBytes: number = DEFAULT_MAX_FILE_BYTES
): FileValidationResult {
  if (!allowedMimeTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Unsupported format (${file.type || 'unknown'}). Allowed: ${allowedMimeTypes
        .map((m) => m.replace('image/', '').toUpperCase())
        .join(', ')}.`,
    };
  }
  if (file.size <= 0) {
    return { valid: false, error: 'The selected file is empty.' };
  }
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File exceeds the ${formatBytes(maxBytes)} browser processing limit.`,
    };
  }
  return { valid: true };
}

/**
 * Formats a byte count into a human-readable string (e.g., "142.5 KB").
 */
export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, idx);
  return `${value >= 100 || idx === 0 ? Math.round(value) : value.toFixed(1)} ${units[idx]}`;
}

/**
 * Computes percentage size reduction (positive means smaller output).
 */
export function computeSavingsPercent(originalBytes: number, processedBytes: number): number {
  if (originalBytes <= 0) return 0;
  return Math.round(((originalBytes - processedBytes) / originalBytes) * 100);
}

/**
 * Builds a clean output filename with a new suffix/extension.
 */
export function buildOutputFilename(originalName: string, suffix: string, extension: string): string {
  const dotIdx = originalName.lastIndexOf('.');
  const base = dotIdx > 0 ? originalName.slice(0, dotIdx) : originalName;
  const cleanExt = extension.startsWith('.') ? extension.slice(1) : extension;
  return `${base}-${suffix}.${cleanExt}`;
}
