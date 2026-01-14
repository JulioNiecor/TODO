import { Coffee, Sparkles } from 'lucide-react';

export const EmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
      <div className="relative mb-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-accent">
          <Coffee className="h-10 w-10 text-primary" />
        </div>
        <Sparkles className="absolute -right-2 -top-2 h-6 w-6 text-priority-medium" />
      </div>
      <h3 className="font-display text-xl font-bold text-foreground">
        ¡Todo en orden! ☕
      </h3>
      <p className="mt-2 max-w-sm font-body text-muted-foreground">
        No tienes tareas pendientes. Disfruta de un momento de tranquilidad o añade algo nuevo que hacer.
      </p>
    </div>
  );
};
