import { CheckCircle2, Clock, ListTodo } from 'lucide-react';

interface StatsCardProps {
  stats: {
    total: number;
    completed: number;
    pending: number;
  };
}

export const StatsCard = ({ stats }: StatsCardProps) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      <div className="rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-cozy">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-primary/10">
            <ListTodo className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-foreground">{stats.total}</p>
            <p className="text-xs font-medium text-muted-foreground">Total</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-cozy">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-priority-low/10">
            <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-priority-low" />
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-foreground">{stats.completed}</p>
            <p className="text-xs font-medium text-muted-foreground">Completadas</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-cozy">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-priority-medium/10">
            <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-priority-medium" />
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-bold text-foreground">{stats.pending}</p>
            <p className="text-xs font-medium text-muted-foreground">Pendientes</p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      {stats.total > 0 && (
        <div className="col-span-1 sm:col-span-3 mt-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-body text-muted-foreground">Progreso del día</span>
            <span className="font-display font-semibold text-primary">{completionRate}%</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-priority-low transition-all duration-500 ease-out"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
