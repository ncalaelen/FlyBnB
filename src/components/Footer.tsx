import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Facebook, Twitter, Instagram } from 'lucide-react';

const columns: { title: string; links: { label: string; to?: string }[] }[] = [
  {
    title: 'Destinations',
    links: [
      { label: 'Paris', to: '/paris' },
      { label: 'Tokyo', to: '/tokyo' },
      { label: 'Santorini', to: '/santorini' },
      { label: 'Dubai' },
      { label: 'All destinations', to: '/destinations' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Onboard services', to: '/services' },
      { label: 'Baggage' },
      { label: 'Check-in' },
      { label: 'Loyalty program' },
      { label: 'Contact us' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Help Center' },
      { label: 'Cancellation' },
      { label: 'Claims' },
      { label: 'Safety' },
      { label: 'Disabilities' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Community forum' },
      { label: 'Our partners' },
      { label: 'Affiliate program' },
      { label: 'Refer a friend' },
      { label: 'Gift cards' },
    ],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary border-t border-border mt-12">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-semibold text-sm text-foreground mb-4">{col.title}</h3>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {link.label}
                      </Link>
                    ) : (
                      <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <span>© 2025 FlyBnB, Inc.</span>
            <span className="hidden md:inline">·</span>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <span className="hidden md:inline">·</span>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <span className="hidden md:inline">·</span>
            <a href="#" className="hover:text-foreground transition-colors">Sitemap</a>
          </div>
          <div className="flex items-center gap-5 text-sm text-foreground">
            <button className="flex items-center gap-1.5 font-semibold hover:underline">
              <Globe className="h-4 w-4" /> English (US)
            </button>
            <button className="font-semibold hover:underline">$ USD</button>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="hover:text-primary"><Facebook className="h-4 w-4" /></a>
              <a href="#" aria-label="Twitter" className="hover:text-primary"><Twitter className="h-4 w-4" /></a>
              <a href="#" aria-label="Instagram" className="hover:text-primary"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
