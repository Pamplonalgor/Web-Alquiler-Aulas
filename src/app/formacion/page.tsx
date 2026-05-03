'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { TrainingCourse } from '@/lib/types';

export default function TrainingPage() {
  const [courses, setCourses] = useState<TrainingCourse[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  if (isLoading) return <main className="pt-32 text-center"><p>Cargando formación...</p></main>;
  if (error) return <main className="pt-32 text-center text-red-500"><p>{error}</p></main>;

  const corporateCourses = courses.filter(c => !c.is_highlighted && !c.title.toLowerCase().includes('algorithmics'));

  return (
    <main className="pt-32">
      <section id="formacion-header" className="max-w-7xl mx-auto px-4">
        <h2 className="section-title text-center text-5xl font-bold mb-8">Nuestra <span>Formación</span></h2>
        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-16 text-lg">
          Potenciamos el talento a través de programas especializados para todas las edades.
        </p>

        {/* Corporate Training Section */}
        <div className="training-category mb-24">
          <div className="category-header text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Formación para <span>Empresas</span></h3>
            <p className="text-slate-400 text-lg">Soluciones a medida para el desarrollo profesional de tu equipo.</p>
          </div>
          <div className="services-grid">
            {corporateCourses.map((course) => (
              <div key={course.id} className="service-item bg-slate-800/50 p-8 rounded-3xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
                <div className="service-icon text-4xl mb-6">{course.icon}</div>
                <h3 className="text-xl font-bold mb-3">{course.title}</h3>
                <p className="text-slate-400 leading-relaxed">{course.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Technological Campus Section */}
        <div className="training-category">
          <div className="category-header text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Campus <span>Tecnológico</span></h3>
            <p className="text-slate-400 text-lg">Preparando a la próxima generación de innovadores.</p>
          </div>
          
          <div className="algorithmics-card mt-12 bg-gradient-to-br from-blue-900/40 to-purple-900/40 rounded-[2.5rem] overflow-hidden border border-blue-500/20 flex flex-col lg:flex-row">
            <div className="algorithmics-info p-8 lg:p-16 flex-1">
              <div className="flex items-center gap-4 mb-8">
                <div className="text-5xl animate-bounce-slow">🚀</div>
                <h3 className="text-4xl lg:text-5xl font-bold text-white">Algorithmics <span className="text-blue-400">5-18 años</span></h3>
              </div>
              <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
                Un campus tecnológico revolucionario donde los niños desarrollan habilidades críticas para el futuro: 
                <span className="text-white font-semibold"> Programación, Diseño y Matemáticas Lógicas</span>.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                <div className="bg-blue-500/10 p-5 rounded-2xl border border-blue-500/20 text-center backdrop-blur-sm">
                  <span className="block text-3xl mb-2">💻</span>
                  <span className="font-semibold text-blue-100">Programación</span>
                </div>
                <div className="bg-purple-500/10 p-5 rounded-2xl border border-purple-500/20 text-center backdrop-blur-sm">
                  <span className="block text-3xl mb-2">🎨</span>
                  <span className="font-semibold text-purple-100">Diseño</span>
                </div>
                <div className="bg-amber-500/10 p-5 rounded-2xl border border-amber-500/20 text-center backdrop-blur-sm">
                  <span className="block text-3xl mb-2">🧮</span>
                  <span className="font-semibold text-amber-100">Lógica</span>
                </div>
              </div>
              <a 
                href="https://es.alg.academy/franquiciadosalgorithmics" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-premium inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-10 rounded-full transition-all shadow-lg shadow-blue-500/20 hover:scale-105"
              >
                Explorar Algorithmics
              </a>
            </div>
            <div className="algorithmics-image min-h-[300px] lg:w-1/3" style={{ 
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.4)), url(/hero.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}></div>
          </div>
        </div>
      </section>
    </main>
  );
}
