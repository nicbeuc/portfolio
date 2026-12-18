import type { ImageMetadata } from 'astro';

const image_modules = import.meta.glob<ImageMetadata>(
  '../assets/images/*.{jpg,jpeg,png,webp,avif}',
  { eager: true, import: 'default' },
);

const images = Object.fromEntries(
  Object.entries(image_modules).map(([path, image]) => {
    const filename = path.split('/').pop()!;
    const name = filename.replace(/\.[^.]+$/, '');
    return [name, image];
  }),
);

export default function getImage(name: string) {
  const image = images[name];
  if (!image) throw new Error(`Unknown image: ${name}`);
  return image;
}