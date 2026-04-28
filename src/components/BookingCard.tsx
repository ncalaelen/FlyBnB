import React from 'react';
import { Star } from 'lucide-react';

interface BookingCardProps {
  price: string;
  rating?: number;
  reviews?: number;
}

const BookingCard: React.FC<BookingCardProps> = ({ price, rating = 4.92, reviews = 318 }) => {
  return (
    <div className="sticky top-32 border border-border rounded-2xl p-6 airbnb-shadow bg-card">
      <div className="flex items-baseline justify-between mb-4">
        <div>
          <span className="text-2xl font-semibold text-foreground">{price}</span>
          <span className="text-foreground"> flight</span>
        </div>
        <div className="flex items-center gap-1 text-sm">
          <Star className="h-3.5 w-3.5 fill-foreground text-foreground" />
          <span className="font-medium">{rating.toFixed(2)}</span>
          <span className="text-muted-foreground">· {reviews} reviews</span>
        </div>
      </div>

      <div className="border border-border rounded-xl overflow-hidden mb-4">
        <div className="grid grid-cols-2">
          <div className="p-3 border-r border-b border-border">
            <div className="text-[10px] font-semibold uppercase tracking-wide">Depart</div>
            <div className="text-sm text-muted-foreground">Add date</div>
          </div>
          <div className="p-3 border-b border-border">
            <div className="text-[10px] font-semibold uppercase tracking-wide">Return</div>
            <div className="text-sm text-muted-foreground">Add date</div>
          </div>
          <div className="p-3 col-span-2">
            <div className="text-[10px] font-semibold uppercase tracking-wide">Passengers</div>
            <div className="text-sm text-muted-foreground">1 guest</div>
          </div>
        </div>
      </div>

      <button className="w-full rausch-gradient text-primary-foreground font-semibold py-3 rounded-xl hover:opacity-95 transition-opacity">
        Reserve
      </button>

      <p className="text-xs text-center text-muted-foreground mt-3">
        You won't be charged yet
      </p>

      <div className="border-t border-border mt-4 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span className="underline">{price} x 1 guest</span>
          <span>{price}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span className="underline">Service fee</span>
          <span>$49</span>
        </div>
        <div className="flex justify-between font-semibold text-foreground pt-2 border-t border-border">
          <span>Total</span>
          <span>{price}+</span>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;
