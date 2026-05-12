// Datos en memoria
let tasks = [
  { id: '1', title: 'Aprender Express', description: 'Hacer el backend por capas', status: 'done' }
];

export const getAllTasks = () => tasks;

export const createTask = (data: any) => {
  const newTask = { 
    id: Date.now().toString(), 
    ...data, 
    createdAt: new Date() 
  };
  tasks.push(newTask);
  return newTask;
};