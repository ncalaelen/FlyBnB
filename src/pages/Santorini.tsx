import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PhotoGallery from '@/components/PhotoGallery';
import BookingCard from '@/components/BookingCard';
import { Star, Award, Wifi, Coffee, Plane, Sparkles } from 'lucide-react';

const images = [
  'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?q=80&w=2070',
  'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1000',
  'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1000',
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=1000',
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000',
];

const Santorini: React.FC = () => {
  return (
    <>
      <Navbar />
      <PhotoGallery images={images} alt="Santorini" />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-start justify-between mb-2">
          <h1 className="text-2xl md:text-[32px] font-semibold">Santorini, Greece</h1>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium bg-secondary px-3 py-1 rounded-full">
            <Award className="h-4 w-4 text-primary" /> Superhost airline
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Star className="h-4 w-4 fill-foreground text-foreground" />
          <span className="font-medium text-foreground">4.97</span>
          <span>· 256 reviews · 1-stop flight from $799</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <section className="border-b border-border pb-8 mb-8">
              <h2 className="text-xl font-semibold mb-3">About this destination</h2>
              <p className="text-foreground/80 leading-relaxed mb-3">
                Santorini is one of the Cyclades islands in the Aegean Sea. Shaped by a 16th-century BC volcanic eruption, the island has rugged landscapes and unmistakable architecture.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                The whitewashed houses of Fira and Oia cling to cliffs above an underwater caldera, overlooking clear blue sea and beaches of black, red and white pebbles.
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
                  { name: 'Oia Village', desc: 'White-washed buildings, blue domes, and legendary sunset views.' },
                  { name: 'Red Beach', desc: 'Striking red volcanic cliffs against deep blue water.' },
                  { name: 'Akrotiri', desc: 'Ancient Minoan settlement, the "Pompeii of the Aegean".' },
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
                  <h3 className="font-semibold mb-1">Late spring (May–Jun)</h3>
                  <p className="text-sm text-muted-foreground">Warm without summer crowds; the island is in bloom.</p>
                </div>
                <div className="border border-border rounded-xl p-4">
                  <h3 className="font-semibold mb-1">Early fall (Sep–Oct)</h3>
                  <p className="text-sm text-muted-foreground">Pleasant weather, fewer tourists and warm seas.</p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <BookingCard price="$799" rating={4.97} reviews={256} />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default Santorini;
