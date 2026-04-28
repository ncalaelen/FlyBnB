import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CategoryBar from '@/components/CategoryBar';
import DestinationCard from '@/components/DestinationCard';

const destinations = [
  { image: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1000', title: 'Paris, France', description: 'City of Light', link: '/paris', price: '$699', rating: 4.95, duration: '7h 30m' },
  { image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1000', title: 'Tokyo, Japan', description: 'Tradition meets neon', link: '/tokyo', price: '$899', rating: 4.91, duration: '13h 15m' },
  { image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=1000', title: 'Santorini, Greece', description: 'Aegean paradise', link: '/santorini', price: '$799', rating: 4.97, duration: '10h 45m' },
  { image: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=1000', title: 'New York, USA', description: 'The Big Apple', link: '#', price: '$499', rating: 4.88, duration: '6h 10m' },
  { image: 'https://images.unsplash.com/photo-1549944850-84e00be4203b?q=80&w=1000', title: 'Dubai, UAE', description: 'Desert luxury', link: '#', price: '$999', rating: 4.93, duration: '14h 00m' },
  { image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=1000', title: 'Sydney, Australia', description: 'Iconic harbour', link: '#', price: '$1,299', rating: 4.89, duration: '21h 30m' },
  { image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073', title: 'London, UK', description: 'Royal & cosmopolitan', link: '#', price: '$549', rating: 4.92, duration: '7h 50m' },
  { image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000', title: 'Venice, Italy', description: 'Floating wonder', link: '#', price: '$649', rating: 4.94, duration: '9h 15m' },
];

const Destinations: React.FC = () => {
  return (
    <>
      <Navbar />
      <CategoryBar />
      <main className="container mx-auto px-4 pt-8 pb-16">
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-2">Explore our destinations</h1>
          <p className="text-muted-foreground">Direct flights to {destinations.length}+ inspiring cities around the globe.</p>
        </header>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {destinations.map((d, i) => <DestinationCard key={i} {...d} />)}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Destinations;
