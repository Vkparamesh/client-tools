export type OutputImageFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface ProcessedImageResult {
  blob: Blob;
  width: number;
  height: number;
  mimeType: OutputImageFormat;
  extension: 'jpg' | 'png' | 'webp';
}

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

const MIME_TO_EXT: Record<OutputImageFormat, 'jpg' | 'png' | 'webp'> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

/**
 * Loads a File/Blob into an ImageBitmap and returns it with its natural dimensions.
 */
export async function decodeImage(file: Blob): Promise<ImageBitmap> {
  if (typeof createImageBitmap === 'function') {
    return createImageBitmap(file);
  }
  throw new Error('createImageBitmap is not supported in this browser.');
}

async function renderBitmapToBlob(
  bitmap: ImageBitmap,
  options: {
    targetWidth: number;
    targetHeight: number;
    sourceRect?: CropRect;
    mimeType: OutputImageFormat;
    quality: number;
    backgroundColor?: string;
  }
): Promise<ProcessedImageResult> {
  const { targetWidth, targetHeight, sourceRect, mimeType, quality, backgroundColor } = options;
  const width = Math.max(1, Math.round(targetWidth));
  const height = Math.max(1, Math.round(targetHeight));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context.');
  }

  if (backgroundColor) {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, width, height);
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  if (sourceRect) {
    ctx.drawImage(
      bitmap,
      sourceRect.x,
      sourceRect.y,
      sourceRect.width,
      sourceRect.height,
      0,
      0,
      width,
      height
    );
  } else {
    ctx.drawImage(bitmap, 0, 0, width, height);
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error('Failed to encode image in the browser.'));
      },
      mimeType,
      Math.min(1, Math.max(0.05, quality))
    );
  });

  return {
    blob,
    width,
    height,
    mimeType,
    extension: MIME_TO_EXT[mimeType],
  };
}

function inferLossyFormat(
  inputMimeType: string,
  outputFormat?: OutputImageFormat
): OutputImageFormat {
  if (outputFormat) return outputFormat;
  if (inputMimeType === 'image/png' || inputMimeType === 'image/webp') {
    return 'image/webp'; // PNG is lossless in canvas.toBlob; WebP gives real lossy compression
  }
  return 'image/jpeg';
}

/**
 * Compresses an image in the browser with configurable quality and optional format override.
 */
export async function compressImage(
  file: File,
  options: { quality: number; outputFormat?: OutputImageFormat }
): Promise<ProcessedImageResult> {
  const bitmap = await decodeImage(file);
  try {
    const inferredFormat = inferLossyFormat(file.type, options.outputFormat);

    return await renderBitmapToBlob(bitmap, {
      targetWidth: bitmap.width,
      targetHeight: bitmap.height,
      mimeType: inferredFormat,
      quality: options.quality,
      backgroundColor: inferredFormat === 'image/jpeg' ? '#ffffff' : undefined,
    });
  } finally {
    bitmap.close();
  }
}

/**
 * Compresses an image to fit within a target byte budget using binary search over
 * Canvas quality, with a gentle downscaling fallback if quality alone is insufficient.
 */
export async function compressImageToTargetBytes(
  file: File,
  targetBytes: number,
  options?: { outputFormat?: OutputImageFormat; maxIterations?: number }
): Promise<ProcessedImageResult> {
  if (!Number.isFinite(targetBytes) || targetBytes <= 0) {
    throw new Error('Target size must be a positive number of bytes.');
  }

  const maxIterations = Math.max(1, Math.min(20, Math.round(options?.maxIterations ?? 8)));
  const inferredFormat = inferLossyFormat(file.type, options?.outputFormat);
  const backgroundColor = inferredFormat === 'image/jpeg' ? '#ffffff' : undefined;

  const bitmap = await decodeImage(file);
  try {
    const initial = await renderBitmapToBlob(bitmap, {
      targetWidth: bitmap.width,
      targetHeight: bitmap.height,
      mimeType: inferredFormat,
      quality: 0.92,
      backgroundColor,
    });

    if (initial.blob.size <= targetBytes) {
      return initial;
    }

    let low = 0.05;
    let high = 0.92;
    let bestUnderTarget: ProcessedImageResult | null = null;
    let smallestAttempt: ProcessedImageResult = initial;

    for (let i = 0; i < maxIterations; i++) {
      const mid = (low + high) / 2;
      const candidate = await renderBitmapToBlob(bitmap, {
        targetWidth: bitmap.width,
        targetHeight: bitmap.height,
        mimeType: inferredFormat,
        quality: mid,
        backgroundColor,
      });

      if (candidate.blob.size < smallestAttempt.blob.size) {
        smallestAttempt = candidate;
      }

      if (candidate.blob.size <= targetBytes) {
        bestUnderTarget = candidate;
        low = mid;
      } else {
        high = mid;
      }
    }

    if (bestUnderTarget) {
      return bestUnderTarget;
    }

    // Gentle downscaling fallback when quality reduction alone cannot reach targetBytes
    let scale = 0.85;
    const maxDownscaleSteps = 12;
    for (let step = 0; step < maxDownscaleSteps; step++) {
      const targetWidth = Math.max(1, Math.round(bitmap.width * scale));
      const targetHeight = Math.max(1, Math.round(bitmap.height * scale));

      const candidate = await renderBitmapToBlob(bitmap, {
        targetWidth,
        targetHeight,
        mimeType: inferredFormat,
        quality: 0.5,
        backgroundColor,
      });

      if (candidate.blob.size < smallestAttempt.blob.size) {
        smallestAttempt = candidate;
      }

      if (candidate.blob.size <= targetBytes) {
        return candidate;
      }

      if (targetWidth === 1 && targetHeight === 1) {
        break;
      }

      scale *= 0.85;
    }

    return smallestAttempt;
  } finally {
    bitmap.close();
  }
}

/**
 * Resizes an image to target dimensions while preserving format or using specified format.
 */
export async function resizeImage(
  file: File,
  options: { width: number; height: number; quality?: number; outputFormat?: OutputImageFormat }
): Promise<ProcessedImageResult> {
  const bitmap = await decodeImage(file);
  try {
    const format: OutputImageFormat =
      options.outputFormat ??
      (file.type === 'image/png'
        ? 'image/png'
        : file.type === 'image/webp'
          ? 'image/webp'
          : 'image/jpeg');

    return await renderBitmapToBlob(bitmap, {
      targetWidth: options.width,
      targetHeight: options.height,
      mimeType: format,
      quality: options.quality ?? 0.9,
      backgroundColor: format === 'image/jpeg' ? '#ffffff' : undefined,
    });
  } finally {
    bitmap.close();
  }
}

/**
 * Converts an image to the requested output format (e.g., JPG -> WebP, PNG -> JPG).
 */
export async function convertImageFormat(
  file: File,
  options: { outputFormat: OutputImageFormat; quality?: number; backgroundColor?: string }
): Promise<ProcessedImageResult> {
  const bitmap = await decodeImage(file);
  try {
    return await renderBitmapToBlob(bitmap, {
      targetWidth: bitmap.width,
      targetHeight: bitmap.height,
      mimeType: options.outputFormat,
      quality: options.quality ?? 0.9,
      backgroundColor:
        options.outputFormat === 'image/jpeg' ? (options.backgroundColor ?? '#ffffff') : undefined,
    });
  } finally {
    bitmap.close();
  }
}

/**
 * Crops an image to the specified pixel rectangle.
 */
export async function cropImage(
  file: File,
  crop: CropRect,
  options?: { quality?: number; outputFormat?: OutputImageFormat }
): Promise<ProcessedImageResult> {
  const bitmap = await decodeImage(file);
  try {
    const safeX = Math.max(0, Math.min(crop.x, bitmap.width - 1));
    const safeY = Math.max(0, Math.min(crop.y, bitmap.height - 1));
    const safeW = Math.max(1, Math.min(crop.width, bitmap.width - safeX));
    const safeH = Math.max(1, Math.min(crop.height, bitmap.height - safeY));

    const format: OutputImageFormat =
      options?.outputFormat ??
      (file.type === 'image/png'
        ? 'image/png'
        : file.type === 'image/webp'
          ? 'image/webp'
          : 'image/jpeg');

    return await renderBitmapToBlob(bitmap, {
      targetWidth: safeW,
      targetHeight: safeH,
      sourceRect: { x: safeX, y: safeY, width: safeW, height: safeH },
      mimeType: format,
      quality: options?.quality ?? 0.92,
      backgroundColor: format === 'image/jpeg' ? '#ffffff' : undefined,
    });
  } finally {
    bitmap.close();
  }
}
