import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DestinationCardProps {
  image: string;
  title: string;
  description: string;
  link: string;
  price?: string;
  rating?: number;
  duration?: string;
  dates?: string;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
  image,
  title,
  description,
  link,
  price,
  rating = 4.92,
  duration,
  dates = 'Apr 24 – May 2',
}) => {
  const [favorited, setFavorited] = useState(false);

  return (
    <Link to={link} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            setFavorited(!favorited);
          }}
          aria-label="Save"
          className="absolute top-3 right-3 p-1.5"
        >
          <Heart
            className={cn(
              'h-7 w-7 stroke-[2] transition-colors drop-shadow-md',
              favorited
                ? 'fill-primary text-primary'
                : 'fill-foreground/40 text-background'
            )}
          />
        </button>
        {/* dot pagination indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={cn(
                'h-1.5 w-1.5 rounded-full',
                i === 0 ? 'bg-background' : 'bg-background/60'
              )}
            />
          ))}
        </div>
      </div>

      <div className="pt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] font-semibold text-foreground truncate">
            {title}
          </h3>
          {price && (
            <span className="shrink-0 text-sm font-bold text-primary">
              From {price}
            </span>
          )}
        </div>
        <p className="text-sm text-muted-foreground truncate">
          {duration ? `Direct flights · ${duration}` : description}
        </p>
        <p className="text-sm text-muted-foreground">{dates}</p>
        <p className="text-sm pt-1 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
          <span className="font-medium text-foreground">{rating.toFixed(2)}</span>
        </p>
      </div>
    </Link>
  );
};

export default DestinationCard;
