
import React, { useState } from 'react';
import { getAnimalHistory, generateAnimalImage } from '../services/geminiService';
import { AnimalInfo } from '../types';

export const AnimalExplorer: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [animal, setAnimal] = useState<AnimalInfo | null>(null);
  const [image, setImage] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setAnimal(null);
    setImage(null);

    try {
      const info = await getAnimalHistory(query);
      if (info) {
        setAnimal(info);
        const imgUrl = await generateAnimalImage(info.name, info.era);
        setImage(imgUrl);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="explorer" className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-stone-800 mb-4">Eksplorasi AI: Sejarah Hewan</h2>
        <p className="text-stone-600 max-w-2xl mx-auto">
          Ketikkan nama hewan apa saja (purba atau modern) untuk mengungkap sejarah evolusi dan rekonstruksi visualnya menggunakan AI.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto mb-12">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cth: Megalodon, Tyrannosaurus, Mammoth..."
          className="flex-1 px-4 py-3 rounded-lg border-2 border-stone-200 focus:border-amber-500 outline-none transition-colors"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all disabled:opacity-50"
        >
          {loading ? (
            <i className="fas fa-spinner animate-spin"></i>
          ) : (
            <i className="fas fa-search"></i>
          )}
          Cari
        </button>
      </form>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-16 h-16 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-stone-500 italic">Membangkitkan data dan citra sejarah...</p>
        </div>
      )}

      {animal && !loading && (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-100 flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="md:w-1/2 relative bg-stone-200 min-h-[300px]">
            {image ? (
              <img src={image} alt={animal.name} className="w-full h-full object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center text-stone-400">
                <i className="fas fa-image text-4xl"></i>
              </div>
            )}
            <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              Rekonstruksi AI
            </div>
          </div>
          
          <div className="md:w-1/2 p-8 lg:p-12">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-3xl font-serif font-bold text-stone-800">{animal.name}</h3>
                <p className="text-amber-600 font-medium italic">{animal.scientificName}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${animal.extinct ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                {animal.extinct ? 'PUNAH' : 'ADA'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-stone-50 p-3 rounded-lg">
                <p className="text-[10px] text-stone-400 font-bold uppercase">Era</p>
                <p className="text-sm font-semibold">{animal.era}</p>
              </div>
              <div className="bg-stone-50 p-3 rounded-lg">
                <p className="text-[10px] text-stone-400 font-bold uppercase">Periode</p>
                <p className="text-sm font-semibold">{animal.period}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <i className="fas fa-info-circle text-amber-500"></i> Deskripsi
                </h4>
                <p className="text-stone-600 leading-relaxed">{animal.description}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <i className="fas fa-dna text-amber-500"></i> Signifikansi Evolusi
                </h4>
                <p className="text-stone-600 leading-relaxed italic">{animal.evolutionarySignificance}</p>
              </div>

              <div>
                <h4 className="text-sm font-bold text-stone-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                  <i className="fas fa-mountain text-amber-500"></i> Habitat
                </h4>
                <p className="text-stone-600 leading-relaxed">{animal.habitat}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
