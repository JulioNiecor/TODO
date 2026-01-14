import { ArrowDownAZ, ArrowUpDown, Calendar, Flag } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export type SortOption = 'created' | 'priority' | 'dueDate' | 'alphabetical';
export type SortDirection = 'asc' | 'desc';

interface SortSelectorProps {
  sortBy: SortOption;
  sortDirection: SortDirection;
  onSortChange: (sort: SortOption) => void;
  onDirectionChange: () => void;
}

const SORT_OPTIONS = [
  { value: 'created', label: 'Fecha de creación', icon: Calendar },
  { value: 'priority', label: 'Prioridad', icon: Flag },
  { value: 'dueDate', label: 'Fecha límite', icon: Calendar },
  { value: 'alphabetical', label: 'Alfabético', icon: ArrowDownAZ },
] as const;

export const SortSelector = ({
  sortBy,
  sortDirection,
  onSortChange,
  onDirectionChange,
}: SortSelectorProps) => {
  const currentOption = SORT_OPTIONS.find((o) => o.value === sortBy);
  const Icon = currentOption?.icon || ArrowUpDown;

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs sm:text-sm text-muted-foreground hidden sm:inline">Ordenar por:</span>
      
      <Select value={sortBy} onValueChange={(v) => onSortChange(v as SortOption)}>
        <SelectTrigger className="w-auto gap-1.5 sm:gap-2 rounded-xl border-border bg-card text-xs sm:text-sm h-8 sm:h-9 px-2 sm:px-3">
          <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SORT_OPTIONS.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              <span className="flex items-center gap-2">
                <option.icon className="h-4 w-4 text-muted-foreground" />
                {option.label}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <button
        onClick={onDirectionChange}
        className={cn(
          'flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-border bg-card transition-all duration-200',
          'hover:bg-accent hover:border-primary/20'
        )}
        title={sortDirection === 'asc' ? 'Ascendente' : 'Descendente'}
      >
        <ArrowUpDown 
          className={cn(
            'h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground transition-transform duration-200',
            sortDirection === 'desc' && 'rotate-180'
          )} 
        />
      </button>
    </div>
  );
};
