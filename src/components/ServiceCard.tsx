import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="py-6">
      <Icon className="h-9 w-9 text-primary mb-4" strokeWidth={1.75} />
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-[15px] text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
};

export default ServiceCard;
