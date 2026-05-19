import type { Task, CreateTaskDTO } from '../types';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';
const API_URL = `${BASE_URL}/api/tasks`;

export const getTasks = async (): Promise<Task[]> => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Error al obtener nodos del servidor');
  const data = await response.json();
  
  return data.map((task: any) => ({
    ...task,
    status: task.status || 'todo'
  }));
};

export const saveTask = async (taskData: CreateTaskDTO): Promise<Task> => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...taskData,
      status: taskData.status || 'todo'
    }),
  });

  if (!response.ok) throw new Error('Error al guardar el nuevo nodo');
  return response.json();
};

export const deleteTaskFromAPI = async (id: string): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Error al eliminar el nodo en el servidor');
};