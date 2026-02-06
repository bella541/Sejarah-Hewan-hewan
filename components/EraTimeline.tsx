
import React from 'react';
import { ERAS } from '../constants';

export const EraTimeline: React.FC = () => {
  return (
    <section id="timeline" className="py-24 bg-stone-950 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif font-bold mb-6">Kronologi Evolusi Hewan</h2>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            Dari kedalaman samudera hingga langit biru, jelajahi bagaimana kehidupan berevolusi melalui periode-periode kritis sejarah Bumi.
          </p>
        </div>

        <div className="space-y-32">
          {ERAS.map((era, index) => (
            <div key={era.id} className="relative">
              {/* Era Header */}
              <div className="flex flex-col md:flex-row items-center gap-8 mb-12">
                <div className={`w-20 h-20 rounded-2xl ${era.color} flex items-center justify-center text-3xl shrink-0 shadow-lg shadow-black/50`}>
                  <i className={`fas ${index === 0 ? 'fa-fish' : index === 1 ? 'fa-dragon' : index === 2 ? 'fa-hippo' : 'fa-leaf'}`}></i>
                </div>
                <div>
                  <div className="flex items-center gap-4 mb-1">
                    <h3 className="text-4xl font-serif font-bold text-white">{era.title}</h3>
                    <span className="text-amber-500 font-mono text-sm border border-amber-500/30 px-3 py-1 rounded-full">{era.years}</span>
                  </div>
                  <p className="text-stone-400 text-lg max-w-3xl">{era.description}</p>
                </div>
              </div>

              {/* Featured Animals Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {era.featuredAnimals.map((animal, aIdx) => (
                  <div 
                    key={animal.name} 
                    className="group bg-stone-900 rounded-3xl overflow-hidden border border-stone-800 hover:border-amber-500/50 transition-all duration-500"
                  >
                    <div className="h-64 relative overflow-hidden">
                      <img 
                        src={`https://placehold.co/800x600/1c1917/amber?text=${encodeURIComponent(animal.name)}`} 
                        alt={animal.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-60"></div>
                      <div className="absolute bottom-4 left-6">
                        <h4 className="text-2xl font-serif font-bold text-white">{animal.name}</h4>
                      </div>
                    </div>
                    <div className="p-8">
                      <p className="text-stone-300 leading-relaxed text-base italic">
                        "{animal.description}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Connector */}
              {index !== ERAS.length - 1 && (
                <div className="absolute left-10 -bottom-24 w-px h-16 bg-gradient-to-b from-amber-500 to-transparent hidden md:block"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
