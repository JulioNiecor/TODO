import { useState, useEffect, useCallback, useMemo } from 'react';
import { Todo, CategoryType, Priority } from '@/types/todo';
import { SortOption, SortDirection } from '@/components/SortSelector';

const STORAGE_KEY = 'cozy-todos';

const loadTodos = (): Todo[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const todos = JSON.parse(stored);
      return todos.map((todo: Todo) => ({
        ...todo,
        dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined,
        createdAt: new Date(todo.createdAt),
      }));
    }
  } catch (error) {
    console.error('Error loading todos:', error);
  }
  return [];
};

const saveTodos = (todos: Todo[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos:', error);
  }
};

const priorityOrder: Record<Priority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>(loadTodos);
  const [filter, setFilter] = useState<CategoryType | 'all'>('all');
  const [sortBy, setSortBy] = useState<SortOption>('created');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const addTodo = useCallback((
    title: string,
    priority: Priority,
    category: CategoryType,
    dueDate?: Date
  ) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const updateTodo = useCallback((id: string, updates: Partial<Todo>) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, ...updates } : todo
      )
    );
  }, []);

  const toggleSortDirection = useCallback(() => {
    setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
  }, []);

  const sortedAndFilteredTodos = useMemo(() => {
    let result = filter === 'all'
      ? [...todos]
      : todos.filter((todo) => todo.category === filter);

    // Sort
    result.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'priority':
          comparison = priorityOrder[b.priority] - priorityOrder[a.priority];
          break;
        case 'dueDate':
          if (!a.dueDate && !b.dueDate) comparison = 0;
          else if (!a.dueDate) comparison = 1;
          else if (!b.dueDate) comparison = -1;
          else comparison = a.dueDate.getTime() - b.dueDate.getTime();
          break;
        case 'alphabetical':
          comparison = a.title.localeCompare(b.title, 'es');
          break;
        case 'created':
        default:
          comparison = b.createdAt.getTime() - a.createdAt.getTime();
          break;
      }

      return sortDirection === 'asc' ? -comparison : comparison;
    });

    return result;
  }, [todos, filter, sortBy, sortDirection]);

  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.completed).length,
    pending: todos.filter((t) => !t.completed).length,
  };

  return {
    todos: sortedAndFilteredTodos,
    allTodos: todos,
    filter,
    setFilter,
    sortBy,
    setSortBy,
    sortDirection,
    toggleSortDirection,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    stats,
  };
};
