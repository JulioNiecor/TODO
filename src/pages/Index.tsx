import { useMemo } from 'react';
import { Leaf } from 'lucide-react';
import { useTodos } from '@/hooks/useTodos';
import { AddTodoForm } from '@/components/AddTodoForm';
import { TodoItem } from '@/components/TodoItem';
import { CategoryFilter } from '@/components/CategoryFilter';
import { StatsCard } from '@/components/StatsCard';
import { EmptyState } from '@/components/EmptyState';
import { SortSelector } from '@/components/SortSelector';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CategoryType } from '@/types/todo';

const Index = () => {
  const {
    todos,
    allTodos,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    sortDirection,
    toggleSortDirection,
    addTodo,
    toggleTodo,
    deleteTodo,
    stats,
  } = useTodos();

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryType | 'all', number> = {
      all: allTodos.length,
      work: 0,
      personal: 0,
      shopping: 0,
      health: 0,
    };
    allTodos.forEach((todo) => {
      counts[todo.category]++;
    });
    return counts;
  }, [allTodos]);

  // Separate completed and pending
  const pendingTodos = todos.filter((t) => !t.completed);
  const completedTodos = todos.filter((t) => t.completed);

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-3xl px-3 sm:px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <Leaf className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h1 className="font-display text-lg sm:text-xl font-bold text-foreground truncate">
                  Tareas Cozy
                </h1>
                <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                  Tu espacio tranquilo para organizarte
                </p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-3xl px-3 sm:px-4 py-4 sm:py-8">
        <div className="space-y-4 sm:space-y-8">
          {/* Stats */}
          <StatsCard stats={stats} />

          {/* Add todo form */}
          <AddTodoForm onAdd={addTodo} />

          {/* Filters and sorting */}
          <div className="space-y-4">
            <CategoryFilter
              filter={filter}
              onFilterChange={setFilter}
              counts={categoryCounts}
            />
            
            <div className="flex justify-end">
              <SortSelector
                sortBy={sortBy}
                sortDirection={sortDirection}
                onSortChange={setSortBy}
                onDirectionChange={toggleSortDirection}
              />
            </div>
          </div>

          {/* Todo list */}
          <div className="space-y-3">
            {pendingTodos.length === 0 && completedTodos.length === 0 ? (
              <EmptyState />
            ) : (
              <>
                {pendingTodos.map((todo, index) => (
                  <div
                    key={todo.id}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <TodoItem
                      todo={todo}
                      onToggle={toggleTodo}
                      onDelete={deleteTodo}
                    />
                  </div>
                ))}

                {completedTodos.length > 0 && (
                  <div className="pt-4">
                    <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                      Completadas ({completedTodos.length})
                    </h2>
                    <div className="space-y-3">
                      {completedTodos.map((todo) => (
                        <TodoItem
                          key={todo.id}
                          todo={todo}
                          onToggle={toggleTodo}
                          onDelete={deleteTodo}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>

      {/* Cozy footer */}
      <footer className="border-t border-border bg-card/30 py-6 text-center">
        <p className="font-body text-sm text-muted-foreground">
          © 2026 Julio Nieto Cordón. Todos los derechos reservados. ☕ Hecho con amor para tu productividad tranquila.
        </p>
      </footer>
    </div>
  );
};

export default Index;
