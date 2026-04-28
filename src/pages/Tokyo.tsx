import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PhotoGallery from '@/components/PhotoGallery';
import BookingCard from '@/components/BookingCard';
import { Star, Award, Wifi, Coffee, Plane, Sparkles } from 'lucide-react';

const images = [
  'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=2071',
  'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=1000',
  'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?q=80&w=1000',
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=1000',
  'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1000',
];

const Tokyo: React.FC = () => {
  return (
    <>
      <Navbar />
      <PhotoGallery images={images} alt="Tokyo" />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-2xl md:text-[32px] font-semibold">Tokyo, Japan</h1>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-secondary px-3 py-1 rounded-full">
            <Award className="h-4 w-4 text-primary" /> Superhost airline
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Star className="h-4 w-4 fill-foreground text-foreground" />
          <span className="font-medium text-foreground">4.91</span>
          <span>· 412 reviews · Direct flight from $899</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <section className="border-b border-border pb-8 mb-8">
              <h2 className="text-xl font-semibold mb-3">About this destination</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">
                Tokyo, Japan's busy capital, blends the ultramodern and the traditional, from neon-lit skyscrapers to historic temples. The opulent Meiji Shinto Shrine is known for its towering gate.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                The Imperial Palace sits amid large public gardens. The city's many museums offer everything from classical art to a reconstructed kabuki theater.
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
                  { name: 'Shibuya Crossing', desc: 'One of the busiest pedestrian crossings in the world.' },
                  { name: 'Tokyo Skytree', desc: 'Spectacular city views from twin observation decks.' },
                  { name: 'Tsukiji Outer Market', desc: 'Iconic food market famed for fresh sushi and street eats.' },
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
                  <h3 className="font-semibold mb-1">Spring (Mar–May)</h3>
                  <p className="text-sm text-muted-foreground">Cherry blossoms transform the city into a pink wonderland.</p>
                </div>
                <div className="border border-border rounded-xl p-4">
                  <h3 className="font-semibold mb-1">Fall (Sep–Nov)</h3>
                  <p className="text-sm text-muted-foreground">Mild temperatures and stunning autumn foliage.</p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <BookingCard price="$899" rating={4.91} reviews={412} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Tokyo;
