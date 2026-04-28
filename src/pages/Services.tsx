import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServiceCard from '@/components/ServiceCard';
import { Wifi, Utensils, Compass, Plane, MapPin, Luggage, Ticket, Award } from 'lucide-react';

const onboard = [
  { icon: Wifi, title: 'In-flight Wi-Fi', description: 'Stay connected at 35,000 feet with high-speed Wi-Fi on every long-haul flight.' },
  { icon: Utensils, title: 'Gourmet dining', description: 'Chef-designed menus with regional specialties and premium beverages on every flight.' },
  { icon: Compass, title: 'Pet-friendly', description: 'Travel with small pets in the cabin on select routes with our pet-friendly policy.' },
  { icon: Ticket, title: 'Entertainment', description: 'Hundreds of movies, shows, music and games on personal HD screens.' },
  { icon: Plane, title: 'Lounge access', description: 'Relax before your flight in our signature lounges with refreshments and showers.' },
  { icon: MapPin, title: 'Priority boarding', description: 'Skip the lines with priority boarding and dedicated baggage handling.' },
  { icon: Luggage, title: 'Generous baggage', description: 'Enjoy a generous baggage allowance across all cabin classes.' },
  { icon: Award, title: 'Flexible booking', description: 'Change your plans without hefty fees, on flexible fares and above.' },
];

const Services: React.FC = () => {
  return (
    <>
      <Navbar />

      <main className="container mx-auto px-4 pt-10 pb-16">
        {/* Hero band */}
        <section className="grid md:grid-cols-2 gap-8 items-center mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] mb-4">
              Travel,<br />elevated.
            </h1>
            <p className="text-lg text-muted-foreground max-w-md">
              Every detail of your journey, designed around you. From check-in to landing, experience what air travel could be.
            </p>
          </div>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1542296332-2e4473faf563?q=80&w=2070"
              alt="FlyBnB onboard"
              className="h-full w-full object-cover"
            />
          </div>
        </section>

        {/* Icon grid */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-semibold mb-2">Why fly with FlyBnB</h2>
          <p className="text-muted-foreground mb-8">A few of the things our travellers love most.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2 border-t border-border">
            {onboard.map((s, i) => (
              <div key={i} className="border-b border-border last:border-b-0 md:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0">
                <ServiceCard {...s} />
              </div>
            ))}
          </div>
        </section>

        {/* Cabin classes */}
        <section className="mb-16">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">Choose your cabin</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: 'First Class', desc: 'Private suites, lie-flat beds, and dining curated by world-renowned chefs.' },
              { name: 'Business Class', desc: 'Spacious lie-flat seats, priority services and elevated dining.' },
              { name: 'Premium Economy', desc: 'Extra legroom, enhanced meals and priority boarding.' },
              { name: 'Economy', desc: 'Comfortable seats, complimentary meals and our friendly service.' },
            ].map((c) => (
              <div key={c.name} className="border border-border rounded-2xl p-6 hover:airbnb-shadow-sm transition-shadow">
                <h3 className="text-lg font-semibold mb-2">{c.name}</h3>
                <p className="text-muted-foreground text-[15px]">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl font-semibold mb-3">Join FlyBnB SkyMiles</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Earn points on every flight and unlock upgrades, lounge access, and exclusive rewards.
          </p>
          <button className="rausch-gradient text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-95 transition-opacity">
            Sign up free
          </button>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Services;
