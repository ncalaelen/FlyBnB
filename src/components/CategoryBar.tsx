import React, { useState } from 'react';
import { Palmtree, Mountain, Landmark, Building2, Wine, Waves, Sparkles, Snowflake, TreePine } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { icon: Sparkles, label: 'Trending' },
  { icon: Palmtree, label: 'Beach' },
  { icon: Mountain, label: 'Mountains' },
  { icon: Landmark, label: 'Cultural' },
  { icon: Building2, label: 'City breaks' },
  { icon: Wine, label: 'Foodie' },
  { icon: Waves, label: 'Islands' },
  { icon: Snowflake, label: 'Arctic' },
  { icon: TreePine, label: 'Nature' },
];

interface CategoryBarProps {
  value?: string;
  onChange?: (label: string) => void;
}

const CategoryBar: React.FC<CategoryBarProps> = ({ value, onChange }) => {
  const [internal, setInternal] = useState('Trending');
  const active = value ?? internal;

  const handleClick = (label: string) => {
    if (onChange) onChange(label);
    else setInternal(label);
  };

  return (
    <div className="sticky top-[72px] z-40 bg-background border-b border-border">
      <div className="container mx-auto">
        <div className="flex gap-8 overflow-x-auto no-scrollbar py-4">
          {categories.map(({ icon: Icon, label }) => {
            const isActive = active === label;
            return (
              <button
                key={label}
                onClick={() => handleClick(label)}
                className={cn(
                  'flex flex-col items-center gap-1.5 min-w-[64px] pb-2 border-b-2 transition-colors',
                  isActive
                    ? 'border-foreground text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                )}
              >
                <Icon className="h-6 w-6" />
                <span className="text-xs font-medium whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CategoryBar;
