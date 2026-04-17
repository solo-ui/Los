export interface Task {
  id: string;
  title: string;
  completed: boolean;
  notes: string;
  createdAt: string;
  deadline?: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

export interface Transaction {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string;
  category: string;
}

export type View = 'home' | 'tasks' | 'finance';
