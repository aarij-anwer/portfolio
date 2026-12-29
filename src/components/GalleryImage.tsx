import type { ImageAsset } from '@/lib/types';

/** A gallery slide's image. Animated images swap to their still for visitors who prefer reduced motion. */
export default function GalleryImage({ image, eager }: { image: ImageAsset; eager: boolean }) {
  return (
    <picture>
      {image.stillSrc ? (
        <source media="(prefers-reduced-motion: reduce)" srcSet={image.stillSrc} />
      ) : null}
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
    </picture>
  );
}
