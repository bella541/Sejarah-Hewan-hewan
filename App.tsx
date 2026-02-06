
import React, { useState, useEffect } from 'react';
import { EraTimeline } from './components/EraTimeline';
import { AnimalExplorer } from './components/AnimalExplorer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-amber-200 selection:text-amber-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center text-white text-xl shadow-lg shadow-amber-600/20">
              <i className="fas fa-paw"></i>
            </div>
            <span className={`text-2xl font-serif font-bold ${scrolled ? 'text-stone-900' : 'text-white'}`}>AnimHistory</span>
          </div>
          <div className={`hidden md:flex gap-10 items-center text-sm font-bold uppercase tracking-wider ${scrolled ? 'text-stone-600' : 'text-stone-200'}`}>
            <a href="#hero" className="hover:text-amber-600 transition-colors">Beranda</a>
            <a href="#timeline" className="hover:text-amber-600 transition-colors">Sejarah Era</a>
            <a href="#explorer" className="bg-amber-600 text-white px-6 py-2.5 rounded-full hover:bg-amber-700 transition-all hover:shadow-lg hover:shadow-amber-600/30">Eksplorasi AI</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517030330234-94c4fa948ebc?auto=format&fit=crop&q=80&w=1920" 
            alt="Nature Background" 
            className="w-full h-full object-cover filter brightness-[0.3] scale-105"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <span className="inline-block text-amber-500 font-bold tracking-[0.4em] uppercase mb-6 animate-in fade-in slide-in-from-top-4 duration-1000">
            Ensiklopedi Evolusi Interaktif
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Saksikan Kebangkitan <br/> <span className="text-amber-600">Kehidupan.</span>
          </h1>
          <p className="text-stone-300 text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed animate-in fade-in duration-1000 delay-500">
            Jelajahi garis waktu biologis dari organisme laut purba hingga raksasa modern. Pelajari adaptasi unik yang memungkinkan mereka bertahan hidup.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
            <a href="#timeline" className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-5 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-xl shadow-amber-900/40">
              Telusuri Garis Waktu
            </a>
            <a href="#explorer" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-10 py-5 rounded-full font-bold text-lg border border-white/30 transition-all">
              Gunakan Detektif AI
            </a>
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce text-amber-500/80">
          <i className="fas fa-chevron-down text-3xl"></i>
        </div>
      </section>

      {/* Featured Insight Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-100 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1546182208-416a71e4ad2e?auto=format&fit=crop&q=80&w=800" 
                alt="Lion portrait" 
                className="relative z-10 rounded-3xl shadow-2xl border-8 border-white"
              />
              <div className="absolute -bottom-6 -right-6 z-20 bg-amber-600 text-white p-8 rounded-2xl shadow-xl max-w-xs">
                <p className="text-sm font-bold uppercase tracking-widest mb-2 opacity-80">Wawasan Evolusi</p>
                <p className="text-lg font-serif italic">"Hanya yang paling beradaptasi yang akan mewariskan kehidupan kepada generasi berikutnya."</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 leading-tight">Mengapa Sejarah Hewan Itu Penting?</h2>
              <div className="space-y-6 text-stone-600 text-lg leading-relaxed">
                <p>
                  Memahami sejarah hewan bukan hanya tentang mempelajari fosil, tetapi tentang memahami ketangguhan kehidupan. Setiap spesies yang ada hari ini adalah pemenang dari pertempuran jutaan tahun melawan perubahan iklim, predator, dan bencana alam.
                </p>
                <ul className="space-y-4">
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mt-1 shrink-0"><i className="fas fa-check text-xs"></i></div>
                    <span>Mengungkap pola migrasi dan pergeseran benua melalui penyebaran spesies.</span>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mt-1 shrink-0"><i className="fas fa-check text-xs"></i></div>
                    <span>Belajar dari kepunahan masa lalu untuk mencegah hilangnya biodiversitas saat ini.</span>
                  </li>
                  <li className="flex gap-4">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mt-1 shrink-0"><i className="fas fa-check text-xs"></i></div>
                    <span>Memahami keterkaitan manusia dengan seluruh jaringan kehidupan di Bumi.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EraTimeline />
      
      <AnimalExplorer />

      {/* Visual Gallery */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-stone-900 mb-4">Galeri Dokumentasi Alam</h2>
            <p className="text-stone-500 max-w-2xl mx-auto">Citra keindahan spesies yang melambangkan kekuatan adaptasi di berbagai lingkungan.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: "1003", label: "Mamalia Pegunungan" },
              { id: "1020", label: "Spesies Beruang" },
              { id: "1018", label: "Predator Hutan" },
              { id: "1025", label: "Burung Migran" }
            ].map((item, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-3xl h-80 shadow-xl transition-all hover:-translate-y-2">
                <img 
                  src={`https://picsum.photos/id/${item.id}/800/1000`} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={item.label}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div>
                    <span className="bg-amber-600 text-[10px] font-bold text-white px-2 py-1 rounded uppercase mb-2 inline-block">Discovery</span>
                    <h5 className="text-white font-serif font-bold text-xl">{item.label}</h5>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 text-stone-500 py-16 border-t border-stone-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-600 rounded-xl flex items-center justify-center text-white text-xl">
                  <i className="fas fa-paw"></i>
                </div>
                <span className="text-white font-serif font-bold text-2xl">AnimHistory</span>
              </div>
              <p className="max-w-md text-lg leading-relaxed">
                Misi kami adalah mendokumentasikan keajaiban evolusi hewan dan menyajikannya secara interaktif untuk menginspirasi kesadaran akan pentingnya pelestarian alam.
              </p>
            </div>
            <div>
              <h6 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navigasi</h6>
              <ul className="space-y-4 text-stone-400">
                <li><a href="#hero" className="hover:text-amber-500 transition-colors">Beranda</a></li>
                <li><a href="#timeline" className="hover:text-amber-500 transition-colors">Garis Waktu</a></li>
                <li><a href="#explorer" className="hover:text-amber-500 transition-colors">Eksplorasi AI</a></li>
              </ul>
            </div>
            <div>
              <h6 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Media Sosial</h6>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"><i className="fab fa-instagram"></i></a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"><i className="fab fa-youtube"></i></a>
                <a href="#" className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"><i className="fab fa-x-twitter"></i></a>
              </div>
            </div>
          </div>
          <div className="text-center text-sm border-t border-stone-900 pt-10">
            <p>&copy; 2024 AnimHistory. Seluruh Hak Cipta Dilindungi. Ditenagai oleh Gemini AI.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
