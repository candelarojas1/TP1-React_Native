// Interface que define la estructura de una Tarea
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

// Tipo para los filtros disponibles
export type FilterType = 'all' | 'active' | 'completed';
