'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';

interface ItemFormProps {
  type: string;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ItemForm({ type, onClose, onSuccess }: ItemFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<Record<string, string | string[] | boolean | null>>({});
  const [files, setFiles] = useState<FileList | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
  };

  const uploadImages = async (): Promise<string[]> => {
    if (!files || files.length === 0) return [];
    
    const uploadPromises = Array.from(files).map(async (file) => {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${type}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('images').getPublicUrl(filePath);
      return data.publicUrl;
    });

    return Promise.all(uploadPromises);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const imageUrls = await uploadImages();
      
      const finalData = { ...formData };
      
      if (type === 'aulas') {
        finalData.images = imageUrls;
        if (typeof formData.equipment === 'string') {
          finalData.equipment = formData.equipment.split(',').map((s: string) => s.trim());
        }
      } else {
        finalData.image_url = imageUrls[0] || null;
      }

      const { error: insertError } = await supabase.from(type).insert([finalData]);
      if (insertError) throw insertError;

      setSuccess(true);
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1500);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Ocurrió un error desconocido';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[2000] flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 p-10 rounded-[2.5rem] max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in-up">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold capitalize">Añadir {type}</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors text-2xl">×</button>
        </div>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl mb-6 flex items-center gap-3">
            <span>⚠️</span> {error}
          </div>
        )}

        {success && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl mb-6 flex items-center gap-3">
            <span>✅</span> ¡Añadido con éxito!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Título / Nombre</label>
            <input 
              type="text" 
              name={type === 'aulas' ? 'name' : 'title'} 
              required 
              onChange={handleInputChange} 
              className="bg-slate-950 border border-slate-800 p-4 rounded-xl focus:border-amber-500 outline-none transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Descripción</label>
            <textarea 
              name="description" 
              rows={3} 
              onChange={handleInputChange} 
              className="bg-slate-950 border border-slate-800 p-4 rounded-xl focus:border-amber-500 outline-none transition-colors w-full" 
            />
          </div>

          {type === 'aulas' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Tamaño</label>
                <input type="text" name="size" placeholder="Ej: 25 m²" onChange={handleInputChange} className="bg-slate-950 border border-slate-800 p-4 rounded-xl focus:border-amber-500 outline-none" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Equipamiento</label>
                <input type="text" name="equipment" placeholder="Separado por comas" onChange={handleInputChange} className="bg-slate-950 border border-slate-800 p-4 rounded-xl focus:border-amber-500 outline-none" />
              </div>
            </div>
          )}

          {(type === 'servicios' || type === 'formacion') && (
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Icono (Emoji)</label>
              <input type="text" name="icon" placeholder="Ej: 📊" onChange={handleInputChange} className="bg-slate-950 border border-slate-800 p-4 rounded-xl focus:border-amber-500 outline-none" />
            </div>
          )}

          {type === 'formacion' && (
            <div className="space-y-4">
              <label className="flex items-center gap-4 cursor-pointer group">
                <input 
                  type="checkbox" 
                  name="is_highlighted" 
                  onChange={(e) => setFormData({ ...formData, is_highlighted: e.target.checked })}
                  className="w-6 h-6 rounded-lg bg-slate-950 border-slate-800 checked:bg-amber-500 accent-amber-500 transition-all"
                />
                <span className="text-slate-300 group-hover:text-white transition-colors">Destacar este curso</span>
              </label>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">URL Externa</label>
                <input type="text" name="external_url" placeholder="https://..." onChange={handleInputChange} className="bg-slate-950 border border-slate-800 p-4 rounded-xl focus:border-amber-500 outline-none" />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest">{type === 'aulas' ? 'Imágenes' : 'Imagen'}</label>
            <input 
              type="file" 
              multiple={type === 'aulas'} 
              accept="image/*" 
              onChange={handleFileChange}
              className="bg-slate-950 border border-slate-800 p-4 rounded-xl file:bg-amber-500 file:text-slate-950 file:border-none file:px-4 file:py-1 file:rounded-md file:mr-4 file:font-bold file:cursor-pointer"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 px-8 py-4 border border-slate-700 rounded-xl font-bold hover:bg-slate-800 transition-all">Cancelar</button>
            <button type="submit" disabled={loading || success} className="flex-1 px-8 py-4 bg-amber-500 text-slate-950 rounded-xl font-bold hover:bg-amber-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Guardando...' : (success ? '¡Listo!' : 'Guardar')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

