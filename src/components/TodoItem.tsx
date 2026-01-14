import { useState } from 'react';
import { format, isToday, isTomorrow, isPast } from 'date-fns';
import { es } from 'date-fns/locale';
import { Check, Trash2, Calendar, Flag } from 'lucide-react';
import { Todo, CATEGORIES, PRIORITY_LABELS } from '@/types/todo';
import { cn } from '@/lib/utils';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityClasses = {
  high: 'bg-priority-high/10 text-priority-high border-priority-high/30',
  medium: 'bg-priority-medium/10 text-priority-medium border-priority-medium/30',
  low: 'bg-priority-low/10 text-priority-low border-priority-low/30',
};

const formatDueDate = (date: Date) => {
  if (isToday(date)) return 'Hoy';
  if (isTomorrow(date)) return 'Mañana';
  return format(date, 'd MMM', { locale: es });
};

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const category = CATEGORIES.find((c) => c.id === todo.category);
  
  const isOverdue = todo.dueDate && isPast(todo.dueDate) && !todo.completed;

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(todo.id), 300);
  };

  return (
    <div
      className={cn(
        'group relative flex items-start gap-3 sm:gap-4 rounded-xl p-3 sm:p-4 transition-all duration-300',
        'bg-card border border-border shadow-cozy hover:shadow-cozy-lg',
        'animate-fade-in',
        todo.completed && 'opacity-60',
        isDeleting && 'scale-95 opacity-0'
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={cn(
          'mt-0.5 flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200',
          todo.completed
            ? 'border-primary bg-primary'
            : 'border-border hover:border-primary hover:bg-accent'
        )}
      >
        {todo.completed && (
          <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-primary-foreground animate-check-pop" />
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0 pr-8 sm:pr-10">
        <p
          className={cn(
            'font-body text-sm sm:text-base font-medium leading-relaxed transition-all duration-200 break-words',
            todo.completed && 'line-through text-muted-foreground'
          )}
        >
          {todo.title}
        </p>

        {/* Meta info */}
        <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Category */}
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 sm:px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
            {category?.emoji} <span className="hidden sm:inline">{category?.name}</span>
          </span>

          {/* Priority */}
          <span
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2 sm:px-2.5 py-0.5 text-xs font-medium',
              priorityClasses[todo.priority]
            )}
          >
            <Flag className="h-3 w-3" />
            <span className="hidden sm:inline">{PRIORITY_LABELS[todo.priority]}</span>
          </span>

          {/* Due date */}
          {todo.dueDate && (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2 sm:px-2.5 py-0.5 text-xs font-medium',
                isOverdue
                  ? 'bg-destructive/10 text-destructive'
                  : 'bg-muted text-muted-foreground'
              )}
            >
              <Calendar className="h-3 w-3" />
              {formatDueDate(todo.dueDate)}
            </span>
          )}
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        className={cn(
          'absolute right-2 sm:right-3 top-2 sm:top-3 rounded-lg p-1.5 sm:p-2 transition-all duration-200',
          'text-muted-foreground hover:bg-destructive/10 hover:text-destructive',
          'opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100'
        )}
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
};
