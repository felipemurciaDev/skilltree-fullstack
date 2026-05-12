export interface Task {
  id: string;
  title: string;
  description: string;
  status?: 'todo' | 'done'; 
  createdAt: string;
}

export interface CreateTaskDTO {
  title: string;
  description: string;
  status?: 'todo' | 'done';
}