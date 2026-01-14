export type Priority = 'high' | 'medium' | 'low';

export type CategoryType = 'work' | 'personal' | 'shopping' | 'health';

export interface Category {
  id: CategoryType;
  name: string;
  emoji: string;
}

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  category: CategoryType;
  dueDate?: Date;
  createdAt: Date;
}

export const CATEGORIES: Category[] = [
  { id: 'work', name: 'Trabajo', emoji: '💼' },
  { id: 'personal', name: 'Personal', emoji: '🏠' },
  { id: 'shopping', name: 'Compras', emoji: '🛒' },
  { id: 'health', name: 'Salud', emoji: '💚' },
];

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: 'Alta',
  medium: 'Media',
  low: 'Baja',
};
