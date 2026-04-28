import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryBar from '@/components/CategoryBar';
import DestinationCard from '@/components/DestinationCard';
import { Link } from 'react-router-dom';
import { Plane, Award, Clock, CreditCard } from 'lucide-react';

const whyFlyWithUs = [
  { icon: Plane, title: 'Modern Fleet', description: 'Experience comfort with our state-of-the-art aircraft.' },
  { icon: Award, title: 'Award-Winning', description: 'Recognized for excellence in customer satisfaction.' },
  { icon: Clock, title: 'Punctuality', description: 'We value your time with industry-leading on-time performance.' },
  { icon: CreditCard, title: 'Flexible Booking', description: 'Change plans with ease with our flexible booking policies.' },
];

type Destination = {
  image: string;
  title: string;
  description: string;
  link: string;
  price?: string;
  rating?: number;
  duration?: string;
  categories: string[];
};

const popular: Destination[] = [
  { image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1000', title: 'Paris, France', description: 'City of Light', link: '/paris', price: '$699', rating: 4.95, duration: '7h 30m', categories: ['Cultural', 'City breaks', 'Foodie'] },
  { image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1000', title: 'Tokyo, Japan', description: 'Tradition meets neon', link: '/tokyo', price: '$899', rating: 4.91, duration: '13h 15m', categories: ['Cultural'] },
  { image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1000', title: 'Santorini, Greece', description: 'Aegean paradise', link: '/santorini', price: '$799', rating: 4.97, duration: '10h 45m', categories: ['Beach', 'Mountains', 'City breaks', 'Foodie', 'Islands'] },
  { image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=1000', title: 'New York, USA', description: 'The Big Apple', link: '/destinations', price: '$499', rating: 4.88, duration: '6h 10m', categories: [] },
];

const trending: Destination[] = [
  { image: 'https://images.unsplash.com/photo-1549944850-84e00be4203b?q=80&w=1000', title: 'Dubai, UAE', description: 'Desert luxury', link: '/destinations', price: '$999', rating: 4.93, duration: '14h 00m', categories: ['Trending'] },
  { image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1000', title: 'Sydney, Australia', description: 'Iconic harbour', link: '/destinations', price: '$1,299', rating: 4.89, duration: '21h 30m', categories: ['Trending'] },
  { image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073', title: 'London, UK', description: 'Royal & cosmopolitan', link: '/destinations', price: '$549', rating: 4.92, duration: '7h 50m', categories: ['Trending', 'City breaks'] },
  { image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000', title: 'Venice, Italy', description: 'Floating wonder', link: '/destinations', price: '$649', rating: 4.94, duration: '9h 15m', categories: ['Trending', 'Cultural', 'City breaks', 'Foodie'] },
];

const extras: Destination[] = [
  { image: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?q=80&w=1000', title: 'Bali, Indonesia', description: 'Tropical escape', link: '/destinations', price: '$849', rating: 4.90, duration: '17h 20m', categories: ['Beach'] },
  { image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000', title: 'Reykjavík, Iceland', description: 'Land of fire & ice', link: '/destinations', price: '$729', rating: 4.87, duration: '8h 40m', categories: ['Arctic'] },
];

const allDestinations: Destination[] = [...popular, ...trending, ...extras];

const inspirations = [
  { src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073', label: 'London' },
  { src: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000', label: 'Venice' },
  { src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=1000', label: 'New York' },
  { src: 'https://images.unsplash.com/photo-1473625247510-8ceb1760943f?q=80&w=1000', label: 'Bali' },
  { src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1000', label: 'Reykjavík' },
  { src: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1000', label: 'Dubai' },
];

const Index: React.FC = () => {
  const location = useLocation();
  const [activeCategory, setActiveCategory] = useState('Trending');

  // Reset filter whenever the user navigates to "/" again (e.g. clicking logo)
  useEffect(() => {
    setActiveCategory('Trending');
  }, [location.key]);

  const isDefault = activeCategory === 'Trending';
  const filtered = isDefault
    ? []
    : allDestinations.filter((d) => d.categories.includes(activeCategory));

  return (
    <>
      <Navbar />
      <CategoryBar value={activeCategory} onChange={setActiveCategory} />

      <main className="container mx-auto px-4 pt-8 pb-16">
        {isDefault ? (
          <>
            {/* Popular */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Popular this week</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {popular.map((d, i) => <DestinationCard key={i} {...d} />)}
              </div>
            </section>

            {/* Trending */}
            <section className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Trending in Europe</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {trending.map((d, i) => <DestinationCard key={i} {...d} />)}
              </div>
            </section>
          </>
        ) : (
          <section className="mb-12">
            <h2 className="text-2xl font-semibold text-foreground mb-6">{activeCategory} destinations</h2>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filtered.map((d, i) => <DestinationCard key={i} {...d} />)}
              </div>
            ) : (
              <p className="text-muted-foreground">No destinations match this category yet — check back soon.</p>
            )}
          </section>
        )}

        {/* Inspiration mosaic */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Inspiration for future getaways</h2>
          <p className="text-muted-foreground mb-6">Discover where FlyBnB flies — handpicked cities to add to your list.</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {inspirations.map((item, i) => (
              <Link
                key={i}
                to="/destinations"
                className={`relative overflow-hidden rounded-2xl group ${
                  i === 0 ? 'md:row-span-2 md:col-span-2 aspect-square md:aspect-auto' : 'aspect-square'
                }`}
              >
                <img src={item.src} alt={item.label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-4 left-4 text-background text-xl md:text-2xl font-semibold">{item.label}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA band */}
        <section className="bg-secondary rounded-2xl p-8 md:p-12 text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold mb-3">Travel, elevated.</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6">
            Join FlyBnB SkyMiles and earn points on every flight. Unlock upgrades, lounge access and exclusive perks.
          </p>
          <Link
            to="/services"
            className="inline-flex rausch-gradient text-primary-foreground font-semibold px-6 py-3 rounded-full hover:opacity-95 transition-opacity"
          >
            Discover our services
          </Link>
        </section>

        {/* Why Fly With Us */}
        <section>
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground mb-2">Why Fly With Us</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">The FlyBnB difference — designed around what matters most to you.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyFlyWithUs.map(({ icon: Icon, title, description }) => (
              <div key={title} className="text-center">
                <div className="mx-auto mb-4 h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Index;
