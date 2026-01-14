import { CategoryType, CATEGORIES } from '@/types/todo';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  filter: CategoryType | 'all';
  onFilterChange: (filter: CategoryType | 'all') => void;
  counts: Record<CategoryType | 'all', number>;
}

export const CategoryFilter = ({ filter, onFilterChange, counts }: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-1.5 sm:gap-2">
      <button
        onClick={() => onFilterChange('all')}
        className={cn(
          'inline-flex items-center gap-1 sm:gap-2 rounded-lg sm:rounded-xl px-2 sm:px-4 py-1 sm:py-2 font-body text-xs sm:text-sm font-medium transition-all duration-200',
          filter === 'all'
            ? 'bg-primary text-primary-foreground shadow-cozy'
            : 'bg-card text-foreground hover:bg-accent border border-border'
        )}
      >
        ✨ <span className="hidden xs:inline">Todas</span>
        <span className={cn(
          'rounded-full px-1.5 sm:px-2 py-0.5 text-xs',
          filter === 'all' ? 'bg-primary-foreground/20' : 'bg-muted'
        )}>
          {counts.all}
        </span>
      </button>
      
      {CATEGORIES.map((category) => (
        <button
          key={category.id}
          onClick={() => onFilterChange(category.id)}
          className={cn(
            'inline-flex items-center gap-1 sm:gap-2 rounded-lg sm:rounded-xl px-2 sm:px-4 py-1 sm:py-2 font-body text-xs sm:text-sm font-medium transition-all duration-200',
            filter === category.id
              ? 'bg-primary text-primary-foreground shadow-cozy'
              : 'bg-card text-foreground hover:bg-accent border border-border'
          )}
        >
          {category.emoji}
          <span className={cn(
            'rounded-full px-1.5 sm:px-2 py-0.5 text-xs',
            filter === category.id ? 'bg-primary-foreground/20' : 'bg-muted'
          )}>
            {counts[category.id]}
          </span>
        </button>
      ))}
    </div>
  );
};
