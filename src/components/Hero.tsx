import React from 'react';
import { Link } from 'react-router-dom';

interface HeroProps {
  bgImage: string;
  title: string;
  subtitle: string;
  cta?: {
    text: string;
    link: string;
  };
  height?: string;
}

const Hero: React.FC<HeroProps> = ({
  bgImage,
  title,
  subtitle,
  cta,
  height = 'h-[60vh] min-h-[420px]',
}) => {
  return (
    <section className="container mx-auto px-4 pt-6">
      <div
        className={`relative ${height} w-full bg-cover bg-center rounded-2xl overflow-hidden`}
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
        <div className="relative h-full flex items-center px-6 md:px-12 lg:px-16">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-semibold text-foreground leading-[1.05] mb-4 animate-fade-in">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-6 animate-fade-in">
              {subtitle}
            </p>
            {cta && (
              <Link
                to={cta.link}
                className="inline-flex items-center rausch-gradient text-primary-foreground font-semibold px-6 py-3 rounded-full hover:opacity-95 transition-opacity animate-fade-in"
              >
                {cta.text}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
