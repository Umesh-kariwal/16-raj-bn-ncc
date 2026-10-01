// =============================================================================
// 16 RAJ BN NCC - CLIENT-SIDE MEDIA OPTIMIZATION UTILITY
// =============================================================================

export interface CompressionOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number; // 0.1 to 1.0
  format?: 'image/webp' | 'image/jpeg';
}

export const MEDIA_LIMITS = {
  MAX_ORIGINAL_IMAGE_MB: 5.0,
  MAX_DOCUMENT_PDF_MB: 10.0,
  MAX_VIDEO_MB: 50.0,
  TARGET_DISPLAY_IMAGE_KB: 500,
  TARGET_THUMBNAIL_KB: 150,
};

/**
 * Validates original file size before processing or uploading
 */
export function validateFileSize(file: File, maxMb: number): { valid: boolean; error?: string } {
  const maxBytes = maxMb * 1024 * 1024;
  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File size (${(file.size / (1024 * 1024)).toFixed(2)} MB) exceeds maximum allowed limit of ${maxMb} MB.`
    };
  }
  return { valid: true };
}

/**
 * Compress image file client-side using HTML5 Canvas
 * Output format WebP for maximum compression efficiency
 */
export async function compressImage(
  file: File, 
  options: CompressionOptions = {}
): Promise<{ blob: Blob; width: number; height: number; sizeKb: number }> {
  const {
    maxWidth = 1920,
    maxHeight = 1080,
    quality = 0.8,
    format = 'image/webp'
  } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Calculate aspect ratio preserving scaling
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        if (height > maxHeight) {
          width = Math.round((width * maxHeight) / height);
          height = maxHeight;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get 2D canvas context for image compression.'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error('Canvas to Blob conversion failed.'));
              return;
            }
            const sizeKb = Math.round(blob.size / 1024);
            resolve({ blob, width, height, sizeKb });
          },
          format,
          quality
        );
      };
      img.onerror = () => reject(new Error('Failed to load image into Canvas.'));
    };
    reader.onerror = () => reject(new Error('Failed to read file.'));
  });
}

/**
 * Generate lightweight thumbnail for gallery grids (Target <= 150 KB)
 */
export async function generateThumbnail(
  file: File
): Promise<{ blob: Blob; sizeKb: number }> {
  return compressImage(file, {
    maxWidth: 400,
    maxHeight: 400,
    quality: 0.7,
    format: 'image/webp'
  });
}
