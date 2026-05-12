import React from 'react';
import { useTasks } from '../context/TaskContext';

export const TaskList: React.FC = () => {
  const { tasks, loading, deleteTask, toggleTaskStatus } = useTasks();

  // Función para calcular los días restantes (Simulación de 7 días)
  const getDaysLeft = (createdAt: string) => {
    const created = new Date(createdAt).getTime();
    const now = new Date().getTime();
    const diff = now - created;
    const daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
    const remaining = 7 - daysPassed;
    return remaining > 0 ? remaining : 0;
  };

  if (loading) return <div className="text-center font-mono text-emerald-500 animate-pulse py-10 tracking-widest">SINCRONIZANDO NUCLEO...</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-slate-500 text-[10px] font-mono uppercase tracking-[0.3em] border-b border-slate-800/50 pb-2">
        ESTADO DE LOS NODOS // {tasks.length} ACTIVOS
      </h2>
      
      {tasks.length === 0 ? (
        <p className="text-center text-slate-600 font-mono py-10 italic text-sm">// Árbol vacío. Memoria disponible.</p>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => {
            const daysLeft = getDaysLeft(task.createdAt);
            
            return (
              <div 
                key={task.id} 
                className={`p-5 bg-slate-900/60 border ${daysLeft === 0 ? 'border-red-900/50' : 'border-slate-800'} rounded-2xl transition-all group`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 cursor-pointer" onClick={() => toggleTaskStatus(task.id)}>
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`w-2 h-2 rounded-full ${task.status === 'done' ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : (daysLeft < 2 ? 'bg-red-500 animate-ping' : 'bg-amber-500')}`}></span>
                      <h3 className={`font-bold text-lg tracking-tight ${task.status === 'done' ? 'text-emerald-400/50 line-through' : 'text-slate-200'}`}>
                        {task.title}
                      </h3>
                    </div>
                    <p className="text-slate-500 text-sm ml-5">{task.description || "// Sin datos."}</p>
                    
                    {/* Indicador de Tiempo / Cuenta Regresiva */}
                    <div className="mt-3 ml-5 flex items-center gap-2">
                      <div className="w-24 h-1 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all ${daysLeft < 2 ? 'bg-red-500' : 'bg-emerald-500/30'}`} 
                          style={{ width: `${(daysLeft / 7) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-[9px] font-mono text-slate-600 uppercase">
                        Auto-eliminación en: {daysLeft} DÍAS
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`text-[10px] font-bold font-mono px-3 py-1 rounded-lg border transition-all ${task.status === 'done' ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500' : 'border-slate-700 text-slate-500 hover:border-emerald-500'}`}
                    >
                      {task.status === 'done' ? 'STABLE' : 'UPDATE'}
                    </button>
                    
                    {/* BOTÓN ELIMINAR (Papelera) */}
                    <button 
                      onClick={() => deleteTask(task.id)}
                      className="text-slate-700 hover:text-red-500 transition-all p-2 bg-slate-800/50 rounded-lg hover:bg-red-500/10"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};