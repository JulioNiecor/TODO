import { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Flag, Tag, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { Priority, CategoryType, CATEGORIES, PRIORITY_LABELS } from '@/types/todo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface AddTodoFormProps {
  onAdd: (title: string, priority: Priority, category: CategoryType, dueDate?: Date) => void;
}

export const AddTodoForm = ({ onAdd }: AddTodoFormProps) => {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState<CategoryType>('personal');
  const [dueDate, setDueDate] = useState<Date | undefined>();
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onAdd(title, priority, category, dueDate);
    setTitle('');
    setDueDate(undefined);
    setPriority('medium');
    setIsExpanded(false);
  };

  const handleBlur = (e: React.FocusEvent) => {
    // Only collapse if clicking outside the form
    if (!e.currentTarget.contains(e.relatedTarget)) {
      if (!title.trim()) {
        setIsExpanded(false);
      }
    }
  };

  const priorityColors = {
    high: 'text-priority-high',
    medium: 'text-priority-medium',
    low: 'text-priority-low',
  };

  const selectedCategory = CATEGORIES.find(c => c.id === category);

  return (
    <form
      onSubmit={handleSubmit}
      onBlur={handleBlur}
      className={cn(
        'relative overflow-hidden rounded-2xl border-2 transition-all duration-500 ease-out',
        isExpanded 
          ? 'border-primary/30 bg-gradient-to-br from-card via-card to-accent/30 shadow-cozy-lg' 
          : 'border-border bg-card shadow-cozy hover:border-primary/20 hover:shadow-cozy-lg'
      )}
    >
      {/* Decorative elements when expanded */}
      {isExpanded && (
        <>
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/5 blur-2xl" />
          <div className="absolute -left-4 bottom-0 h-24 w-24 rounded-full bg-secondary/50 blur-xl" />
        </>
      )}

      <div className="relative p-4 sm:p-5">
        {/* Main input area */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className={cn(
            'flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl transition-all duration-300',
            isExpanded 
              ? 'bg-primary text-primary-foreground shadow-lg' 
              : 'bg-primary/10 text-primary'
          )}>
            {isExpanded ? (
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 animate-bounce-soft" />
            ) : (
              <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onFocus={() => setIsExpanded(true)}
              placeholder={isExpanded ? "Escribe tu nueva tarea..." : "¿Qué necesitas hacer hoy?"}
              className={cn(
                'border-0 bg-transparent font-body text-base sm:text-lg placeholder:text-muted-foreground/60 focus-visible:ring-0',
                isExpanded ? 'h-10 sm:h-12' : 'h-9 sm:h-10'
              )}
            />
            {!isExpanded && (
              <p className="mt-0.5 text-xs text-muted-foreground hidden sm:block">
                Haz clic para añadir una tarea nueva ✨
              </p>
            )}
          </div>
        </div>

        {/* Expanded options */}
        {isExpanded && (
          <div className="mt-6 space-y-4 animate-fade-in">
            {/* Quick category selection */}
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Categoría
              </label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200',
                      category === cat.id
                        ? 'bg-primary text-primary-foreground shadow-md scale-105'
                        : 'bg-secondary/70 text-secondary-foreground hover:bg-secondary hover:scale-102'
                    )}
                  >
                    <span className="text-base">{cat.emoji}</span>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Priority and date row */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-end gap-4">
              {/* Priority */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Prioridad
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPriority(p)}
                      className={cn(
                        'flex items-center gap-1.5 rounded-xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium transition-all duration-200',
                        priority === p
                          ? 'bg-card shadow-md border-2 scale-105'
                          : 'bg-secondary/50 hover:bg-secondary',
                        priority === p && p === 'high' && 'border-priority-high text-priority-high',
                        priority === p && p === 'medium' && 'border-priority-medium text-priority-medium',
                        priority === p && p === 'low' && 'border-priority-low text-priority-low'
                      )}
                    >
                      <Flag className={cn('h-3 w-3 sm:h-3.5 sm:w-3.5', priorityColors[p])} />
                      {PRIORITY_LABELS[p]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date picker */}
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Fecha límite
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className={cn(
                        'h-9 sm:h-10 gap-2 rounded-xl border-2 bg-card px-3 sm:px-4 text-sm transition-all duration-200 hover:scale-105',
                        dueDate 
                          ? 'border-primary/30 text-foreground' 
                          : 'border-border text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="h-4 w-4" />
                      <span className="truncate">{dueDate ? format(dueDate, "d 'de' MMMM", { locale: es }) : 'Sin fecha'}</span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={dueDate}
                      onSelect={setDueDate}
                      initialFocus
                      className="pointer-events-auto"
                      disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Submit button */}
              <div className="w-full sm:w-auto sm:ml-auto">
                <Button
                  type="submit"
                  disabled={!title.trim()}
                  className={cn(
                    'w-full sm:w-auto h-10 sm:h-11 rounded-xl px-4 sm:px-6 font-display text-sm sm:text-base font-semibold transition-all duration-300',
                    'bg-primary hover:bg-primary/90 hover:scale-105 hover:shadow-lg',
                    'disabled:opacity-50 disabled:hover:scale-100'
                  )}
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Añadir tarea
                </Button>
              </div>
            </div>

            {/* Preview card */}
            {title.trim() && (
              <div className="mt-4 rounded-xl border border-dashed border-primary/30 bg-primary/5 p-4 animate-fade-in">
                <p className="text-xs font-medium text-muted-foreground mb-2">Vista previa:</p>
                <div className="flex items-center gap-3">
                  <span className="text-lg">{selectedCategory?.emoji}</span>
                  <span className="font-medium text-foreground">{title}</span>
                  <Flag className={cn('h-4 w-4 ml-auto', priorityColors[priority])} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </form>
  );
};
