import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Globe, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import SearchPill from './SearchPill';
import horizonLogo from '@/assets/horizon-logo.png';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showCompact = scrolled || !isHome;

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <img src={horizonLogo} alt="FlyBnB logo" className="h-8 w-8 rounded-lg" />
            <span className="hidden sm:inline rausch-text text-xl font-bold tracking-tight">
              FlyBnB
            </span>
          </Link>

          {/* Center search */}
          <div className="hidden md:flex flex-1 justify-center px-8">
            {showCompact ? (
              <SearchPill compact />
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="flex gap-6 text-sm font-medium">
                  <Link to="/destinations" className="text-foreground hover:text-primary transition-colors">
                    Destinations
                  </Link>
                  <Link to="/services" className="text-foreground hover:text-primary transition-colors">
                    Services
                  </Link>
                  <button className="text-muted-foreground hover:text-foreground transition-colors">
                    Experiences
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right cluster */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/services"
              className="hidden lg:inline-block text-sm font-medium px-4 py-2 rounded-full hover:bg-muted transition-colors"
            >
              List your destination
            </Link>
            <button
              aria-label="Language"
              className="hidden sm:inline-flex p-3 rounded-full hover:bg-muted transition-colors"
            >
              <Globe className="h-4 w-4" />
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center gap-2 border border-border rounded-full pl-3 pr-1.5 py-1.5 hover:airbnb-shadow-sm transition-shadow"
              aria-label="User menu"
            >
              <Menu className="h-4 w-4" />
              <span className="bg-foreground text-background rounded-full p-1.5">
                <User className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Expanded search row on home (desktop) */}
        {isHome && !scrolled && (
          <div className="hidden md:flex justify-center pb-4">
            <SearchPill />
          </div>
        )}

        {/* Mobile compact search */}
        <div className="md:hidden pb-3">
          <SearchPill compact className="w-full" />
        </div>
      </div>

      {/* Dropdown menu */}
      {menuOpen && (
        <div className="absolute right-4 top-16 w-56 bg-background border border-border rounded-xl airbnb-shadow py-2 animate-fade-in">
          <Link to="/destinations" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-medium hover:bg-muted">
            Destinations
          </Link>
          <Link to="/services" onClick={() => setMenuOpen(false)} className="block px-4 py-2 text-sm font-medium hover:bg-muted">
            Services
          </Link>
          <div className="border-t border-border my-2" />
          <a href="#" className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Sign up</a>
          <a href="#" className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Log in</a>
          <a href="#" className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted">Help center</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
