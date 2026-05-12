import React, { useState } from 'react';
import { useTasks } from '../context/TaskContext';

export const TaskForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const { addTask } = useTasks();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addTask(title, description);
    setTitle('');
    setDescription('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-emerald-500 text-xs font-mono mb-1 uppercase tracking-wider">Nombre del Nodo</label>
        <input
          type="text"
          placeholder="Ej: Masterizar React Hooks"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
        />
      </div>
      <div>
        <label className="block text-emerald-500 text-xs font-mono mb-1 uppercase tracking-wider">Documentación / Notas</label>
        <textarea
          placeholder="Descripción técnica del avance..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg text-white placeholder-slate-600 focus:ring-1 focus:ring-emerald-500 outline-none transition-all h-24"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 rounded-lg uppercase tracking-tighter transition-all transform hover:scale-[1.02] active:scale-95"
      >
        Desbloquear Nodo
      </button>
    </form>
  );
};