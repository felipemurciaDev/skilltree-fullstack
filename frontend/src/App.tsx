import { TaskForm } from './components/taskForm';
import { TaskList } from './components/taskList';
export default App;

function App() {
  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 tracking-tighter">
            SKILL<span className="text-white">TREE</span>
          </h1>
          <p className="text-slate-400 mt-3 font-mono text-sm uppercase tracking-widest">
            // Forjando el stack tecnológico del futuro
          </p>
        </header>

        <main className="space-y-8">
          <section className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
             <TaskForm />
          </section>
          <TaskList />
        </main>
      </div>
    </div>
  );
}