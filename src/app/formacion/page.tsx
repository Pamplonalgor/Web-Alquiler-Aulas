'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { TrainingCourse } from '@/lib/types';

export default function TrainingPage() {
  const [courses, setCourses] = useState<TrainingCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'empresa' | 'algorithmics'>('empresa');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data, error: fetchError } = await supabase.from('formacion').select('*');
        if (fetchError) throw fetchError;
        if (data) setCourses(data);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        console.error('Error fetching courses:', errorMessage);
        setError('No se pudieron cargar los cursos. Por favor, inténtalo de nuevo más tarde.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (isLoading) return <main className="pt-32 text-center bg-slate-950 min-h-screen"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto"></div></main>;
  if (error) return <main className="pt-32 text-center text-red-500 bg-slate-950 min-h-screen"><p>{error}</p></main>;

  const corporateCourses = courses.filter(c => !c.is_highlighted && !c.title.toLowerCase().includes('algorithmics'));

  return (
    <main className="pt-32 min-h-screen bg-slate-950 text-white">
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tighter">Nuestra <span className="text-amber-500">Formación</span></h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed">
            Programas diseñados para potenciar el talento en todas las etapas del desarrollo.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-20">
          <div className="bg-slate-900/50 p-2 rounded-full border border-slate-800 flex gap-2 backdrop-blur-sm">
            <button 
              onClick={() => setActiveTab('empresa')}
              className={`px-8 py-4 rounded-full font-black text-sm transition-all duration-300 ${
                activeTab === 'empresa' 
                  ? 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-500/20 scale-105' 
                  : 'text-slate-500 hover:text-white'
              }`}
            >
              Formación Empresa
            </button>
            <button 
              onClick={() => setActiveTab('algorithmics')}
              className={`px-8 py-4 rounded-full font-black text-sm transition-all duration-300 ${
                activeTab === 'algorithmics' 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 scale-105' 
                  : 'text-slate-500 hover:text-white'
              }`}
            >
              Formación Algorithmics
            </button>
          </div>
        </div>

        {/* Content Sections */}
        <div className="transition-all duration-500">
          {activeTab === 'empresa' ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-16">
                <h3 className="text-3xl font-bold mb-4">Soluciones para <span className="text-amber-500">Profesionales</span></h3>
                <p className="text-slate-400 max-w-xl mx-auto">Capacitación de alto nivel para equipos que buscan liderar el cambio tecnológico.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {corporateCourses.map((course) => (
                  <div key={course.id} className="group bg-slate-900/30 p-10 rounded-[2.5rem] border border-slate-800 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-2">
                    <div className="w-16 h-16 bg-amber-500/10 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 transition-transform">{course.icon}</div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-amber-400 transition-colors">{course.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{course.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="text-center mb-16">
                <h3 className="text-3xl font-bold mb-4">Campus <span className="text-blue-500">Tecnológico</span></h3>
                <p className="text-slate-400 max-w-xl mx-auto">Preparando a la próxima generación de innovadores de 5 a 18 años.</p>
              </div>
              
              <div className="bg-gradient-to-br from-blue-900/40 to-indigo-900/40 rounded-[4rem] overflow-hidden border border-blue-500/20 flex flex-col lg:flex-row shadow-2xl">
                <div className="p-12 lg:p-20 flex-1">
                  <div className="flex items-center gap-6 mb-10">
                    <div className="text-6xl animate-bounce-slow">🚀</div>
                    <h3 className="text-4xl lg:text-6xl font-black text-white tracking-tighter">Algorithmics</h3>
                  </div>
                  <p className="text-2xl text-slate-300 mb-12 leading-relaxed">
                    Un campus tecnológico donde los niños desarrollan habilidades críticas: 
                    <span className="text-white font-bold"> Programación, Diseño y Matemáticas Lógicas</span>.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
                    <div className="bg-blue-500/10 p-8 rounded-3xl border border-blue-500/20 text-center backdrop-blur-md hover:bg-blue-500/20 transition-colors">
                      <span className="block text-4xl mb-3">💻</span>
                      <span className="font-bold text-blue-100 uppercase tracking-widest text-xs">Programación</span>
                    </div>
                    <div className="bg-indigo-500/10 p-8 rounded-3xl border border-indigo-500/20 text-center backdrop-blur-md hover:bg-indigo-500/20 transition-colors">
                      <span className="block text-4xl mb-3">🎨</span>
                      <span className="font-bold text-indigo-100 uppercase tracking-widest text-xs">Diseño Digital</span>
                    </div>
                    <div className="bg-cyan-500/10 p-8 rounded-3xl border border-cyan-500/20 text-center backdrop-blur-md hover:bg-cyan-500/20 transition-colors">
                      <span className="block text-4xl mb-3">🧮</span>
                      <span className="font-bold text-cyan-100 uppercase tracking-widest text-xs">Lógica</span>
                    </div>
                  </div>
                  <a 
                    href="https://es.alg.academy/franquiciadosalgorithmics" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center gap-4 bg-white text-blue-950 font-black py-6 px-12 rounded-full transition-all hover:bg-blue-400 hover:text-white shadow-2xl hover:scale-105 active:scale-95 group"
                  >
                    Explorar Algorithmics
                    <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                  </a>
                </div>
                <div className="lg:w-2/5 min-h-[400px]" style={{ 
                    backgroundImage: 'url(/hero.png)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}></div>
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
