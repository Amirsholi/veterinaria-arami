import Image from "next/image";

type GalleryGridProps = {
  images: Array<{
    src: string;
    alt: string;
  }>;
  imageLabel: string;
};

export function GalleryGrid({ images, imageLabel }: GalleryGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {images.map((image, index) => (
        <figure
          className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white shadow-sm"
          key={`${image.src}-${index}`}
        >
          <Image
            alt={`${imageLabel} ${index + 1}: ${image.alt}`}
            className="object-cover transition duration-500 hover:scale-105"
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            src={image.src}
          />
        </figure>
      ))}
    </div>
  );
}
