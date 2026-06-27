export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  categoryId: number; 
  createdAt: Date;
  updatedAt: Date;
}