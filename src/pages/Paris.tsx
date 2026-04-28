import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PhotoGallery from '@/components/PhotoGallery';
import BookingCard from '@/components/BookingCard';
import { Star, Award, Wifi, Coffee, Plane, Sparkles } from 'lucide-react';

const images = [
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073',
  'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1000',
  'https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?q=80&w=1000',
  'https://images.unsplash.com/photo-1551887373-3c5bd224f6e2?q=80&w=1000',
  'https://images.unsplash.com/photo-1520939817895-060bdaf4fe1b?q=80&w=1000',
];

const Paris: React.FC = () => {
  return (
    <>
      <Navbar />
      <PhotoGallery images={images} alt="Paris" />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-2xl md:text-[32px] font-semibold">Paris, France</h1>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-secondary px-3 py-1 rounded-full">
            <Award className="h-4 w-4 text-primary" /> Superhost airline
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Star className="h-4 w-4 fill-foreground text-foreground" />
          <span className="font-medium text-foreground">4.95</span>
          <span>· 318 reviews · Direct flight from $699</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <section className="border-b border-border pb-8 mb-8">
              <h2 className="text-xl font-semibold mb-3">About this destination</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">
                Paris, the capital of France, is a global center for art, fashion, gastronomy and culture. Its 19th-century cityscape is crisscrossed by wide boulevards and the River Seine.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                Beyond the Eiffel Tower and Notre-Dame, the city is known for cafe culture and designer boutiques along the Rue du Faubourg Saint-Honoré.
              </p>
            </section>

            <section className="border-b border-border pb-8 mb-8">
              <h2 className="text-xl font-semibold mb-5">What this trip offers</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {[
                  { icon: Wifi, label: 'In-flight Wi-Fi' },
                  { icon: Plane, label: 'Lie-flat seats' },
                  { icon: Sparkles, label: 'Lounge access' },
                  { icon: Coffee, label: 'Gourmet dining' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-4">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                    <span className="text-[15px]">{label}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="border-b border-border pb-8 mb-8">
              <h2 className="text-xl font-semibold mb-5">Things to do</h2>
              <div className="space-y-4">
                {[
                  { name: 'Eiffel Tower', desc: 'The iconic iron lattice tower on the Champ de Mars.' },
                  { name: 'Louvre Museum', desc: 'The world\'s largest art museum, home to the Mona Lisa.' },
                  { name: 'Montmartre', desc: 'Artistic hilltop quarter crowned by Sacré-Cœur Basilica.' },
                ].map((p) => (
                  <div key={p.name}>
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="text-muted-foreground text-[15px]">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-3">Best time to visit</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="border border-border rounded-xl p-4">
                  <h3 className="font-semibold mb-1">Spring (Apr–Jun)</h3>
                  <p className="text-sm text-muted-foreground">Mild temperatures and blooming gardens, with fewer crowds.</p>
                </div>
                <div className="border border-border rounded-xl p-4">
                  <h3 className="font-semibold mb-1">Fall (Sep–Oct)</h3>
                  <p className="text-sm text-muted-foreground">Comfortable weather and beautiful autumn colors.</p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <BookingCard price="$699" rating={4.95} reviews={318} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Paris;
