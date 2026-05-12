import * as taskService from '../services/taskService';

export const getTasks = (req: any, res: any) => {
  try {
    const tasks = taskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener tareas' });
  }
};

export const postTask = (req: any, res: any) => {
  try {
    const newTask = taskService.createTask(req.body);
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear tarea' });
  }
};