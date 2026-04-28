import React from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchPillProps {
  compact?: boolean;
  className?: string;
}

const Field: React.FC<{
  label: string;
  placeholder: string;
  className?: string;
}> = ({ label, placeholder, className }) => (
  <button
    type="button"
    className={cn(
      'flex flex-col text-left px-6 py-3 rounded-full hover:bg-muted transition-colors',
      className
    )}
  >
    <span className="text-xs font-semibold text-foreground">{label}</span>
    <span className="text-sm text-muted-foreground">{placeholder}</span>
  </button>
);

const SearchPill: React.FC<SearchPillProps> = ({ compact = false, className }) => {
  if (compact) {
    return (
      <button
        type="button"
        className={cn(
          'flex items-center gap-3 rounded-full border border-border bg-background pl-5 pr-2 py-2 airbnb-shadow-sm hover:airbnb-shadow transition-shadow',
          className
        )}
      >
        <span className="text-sm font-semibold">Anywhere</span>
        <span className="h-5 w-px bg-border" />
        <span className="text-sm font-semibold">Any week</span>
        <span className="h-5 w-px bg-border" />
        <span className="text-sm text-muted-foreground">Add passengers</span>
        <span className="rausch-gradient text-primary-foreground rounded-full p-2">
          <Search className="h-4 w-4" />
        </span>
      </button>
    );
  }

  return (
    <div
      className={cn(
        'flex items-center rounded-full border border-border bg-background airbnb-shadow-sm hover:airbnb-shadow transition-shadow p-1.5',
        className
      )}
    >
      <Field label="From" placeholder="Where from?" />
      <span className="h-8 w-px bg-border" />
      <Field label="To" placeholder="Where to?" />
      <span className="h-8 w-px bg-border" />
      <Field label="Depart" placeholder="Add date" />
      <span className="h-8 w-px bg-border" />
      <Field label="Return" placeholder="Add date" />
      <span className="h-8 w-px bg-border" />
      <div className="flex items-center pl-4 pr-2 py-1">
        <Field label="Passengers" placeholder="Add passengers" className="px-2" />
        <button
          type="button"
          aria-label="Search"
          className="rausch-gradient text-primary-foreground rounded-full p-3 ml-2 hover:opacity-95 transition-opacity"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default SearchPill;
