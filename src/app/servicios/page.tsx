'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Service } from '@/lib/types';

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data, error: fetchError } = await supabase.from('servicios').select('*');
        if (fetchError) throw fetchError;
        if (data) setServices(data);
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        console.error('Error fetching services:', errorMessage);
        setError('No se pudieron cargar los servicios. Por favor, inténtalo de nuevo más tarde.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchServices();
  }, []);

  if (isLoading) return <main className="pt-32 text-center text-white"><p>Cargando servicios...</p></main>;
  if (error) return <main className="pt-32 text-center text-red-500"><p>{error}</p></main>;

  return (
    <main className="pt-32 bg-slate-950 text-white min-h-screen">
      <section id="services-header" className="max-w-7xl mx-auto px-4 text-center mb-16">
        <h2 className="section-title text-5xl font-bold mb-8">Nuestros <span>Servicios</span></h2>
        <p className="text-center text-slate-400 max-w-2xl mx-auto mb-20 text-lg">
          Ofrecemos soluciones integrales para que te concentres en lo que realmente importa: tu formación y tus alumnos.
        </p>
      </section>

      <div className="services-list">
        {services.map((service, index) => (
          <section key={service.id} className={`w-full py-24 ${index % 2 !== 0 ? 'bg-slate-900/30' : 'bg-transparent'}`}>
            <div className={`max-w-7xl mx-auto px-4 flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16`}>
              <div className="flex-1">
                <div className="text-6xl mb-8 transform hover:scale-110 transition-transform duration-300 inline-block">{service.icon}</div>
                <h3 className="text-4xl font-bold mb-6 text-amber-500">{service.title}</h3>
                <p className="text-xl text-slate-300 leading-relaxed mb-8 max-w-xl">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-4">
                  {['Soporte 24/7', 'Configuración IT', 'Alta Velocidad'].map((tag) => (
                    <span key={tag} className="bg-slate-800 text-slate-300 px-4 py-2 rounded-full text-sm font-medium border border-slate-700">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full h-[400px] rounded-[3rem] overflow-hidden shadow-2xl border border-slate-800">
                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{ 
                  backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.5)), url(/hero.png)`
                }}></div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* Premium Perks Section */}
      <section className="py-32 bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-20">Experiencia <span className="text-amber-500">Premium</span> Incluida</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '☕', title: 'Coffee Break', desc: 'Selección de cafés y tés de cortesía.' },
              { icon: '🤝', title: 'Recepción', desc: 'Atención personalizada para tus visitas.' },
              { icon: '✨', title: 'Mantenimiento', desc: 'Espacios siempre impecables.' }
            ].map((perk) => (
              <div key={perk.title} className="group bg-slate-800/40 p-10 rounded-[2.5rem] border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-2">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">{perk.icon}</div>
                <h4 className="text-2xl font-bold mb-4">{perk.title}</h4>
                <p className="text-slate-400 text-lg leading-relaxed">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
