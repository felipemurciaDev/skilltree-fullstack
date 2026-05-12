import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Task } from '../types'; 
import * as api from '../api/client';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  addTask: (title: string, description: string) => Promise<void>;
  deleteTask: (id: string) => void;
  toggleTaskStatus: (id: string) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await api.getTasks();
        // Aseguramos que cada tarea tenga un status al cargar
        const tasksWithStatus = data.map((t: any) => ({
          ...t,
          status: t.status || 'todo'
        }));
        setTasks(tasksWithStatus);
      } catch (err) {
        console.error("Error al cargar nodos:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const addTask = async (title: string, description: string) => {
    try {
      const newTask = await api.saveTask({ title, description });
      // Añadimos el nodo con status 'todo' por defecto
      setTasks(prev => [...prev, { ...newTask, status: 'todo' }]);
    } catch (err) {
      console.error("Error al añadir nodo:", err);
    }
  };

  const deleteTask = (id: string) => {
    // Borrado lógico en el frontend
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const toggleTaskStatus = (id: string) => {
    // Cambiamos el estado visualmente
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, status: task.status === 'todo' ? 'done' : 'todo' } 
        : task
    ));
  };

  return (
    <TaskContext.Provider value={{ tasks, loading, addTask, deleteTask, toggleTaskStatus }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks debe usarse dentro de un TaskProvider');
  return context;
};