import React from 'react';
import { Grid3x3 } from 'lucide-react';

interface PhotoGalleryProps {
  images: string[];
  alt: string;
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ images, alt }) => {
  const [main, ...rest] = images;
  const thumbs = rest.slice(0, 4);

  return (
    <div className="container mx-auto px-4 pt-6">
      <div className="relative grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 md:h-[480px] rounded-2xl overflow-hidden">
        <div className="md:col-span-2 md:row-span-2 h-64 md:h-full">
          <img src={main} alt={alt} className="h-full w-full object-cover" />
        </div>
        {thumbs.map((src, i) => (
          <div key={i} className="hidden md:block h-full overflow-hidden">
            <img src={src} alt={`${alt} ${i + 2}`} className="h-full w-full object-cover" />
          </div>
        ))}
        <button
          type="button"
          className="absolute bottom-4 right-4 bg-background text-foreground border border-foreground/20 rounded-lg px-3 py-2 text-sm font-semibold flex items-center gap-2 hover:airbnb-shadow-sm transition-shadow"
        >
          <Grid3x3 className="h-4 w-4" />
          Show all photos
        </button>
      </div>
    </div>
  );
};

export default PhotoGallery;
