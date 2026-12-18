import sharp from 'sharp';
import type { ImageMetadata } from 'astro';

const previews = new Map<string, Promise<string>>();

export default function generatePreviewImage(image: ImageMetadata) {
  const file = (image as ImageMetadata & { fsPath?: string }).fsPath;
  if (!file) throw new Error(`No file path for ${image.src}`);

  let preview = previews.get(file);
  if (!preview) {
    preview = sharp(file)
      .rotate()
      .resize({ width: 24 })
      .webp({ quality: 100 })
      .toBuffer()
      .then((buffer) => `data:image/webp;base64,${buffer.toString('base64')}`);
    previews.set(file, preview);
  }
  return preview;
}
