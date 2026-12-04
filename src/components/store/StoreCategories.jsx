import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../../data/storeData';

export default function StoreCategories({ onSelectCategory }) {
  const categoriesToShow = CATEGORIES.filter((c) => c.id !== 'todos');
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef(null);

  const handleCategoryClick = (categoryId) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
    const collectionEl = document.getElementById('coleccion');
    if (collectionEl) {
      collectionEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollPosition = container.scrollLeft;
      const cardWidth = container.firstElementChild ? container.firstElementChild.offsetWidth + 20 : 300;
      const index = Math.round(scrollPosition / cardWidth);
      setActiveSlide(Math.min(categoriesToShow.length - 1, Math.max(0, index)));
    }
  };

  const scrollToSlide = (idx) => {
    if (scrollRef.current) {
      const cards = scrollRef.current.children;
      if (cards[idx]) {
        cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  };

  // Auto-play no carrossel mobile a cada 15 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      if (typeof window === 'undefined' || window.innerWidth >= 640 || !scrollRef.current) return;
      setActiveSlide((prev) => {
        const nextIdx = (prev + 1) % categoriesToShow.length;
        const container = scrollRef.current;
        const card = container.children[nextIdx];
        if (card) {
          const targetLeft = card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
          container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
        return nextIdx;
      });
    }, 15000);

    return () => clearInterval(interval);
  }, [categoriesToShow.length]);

  return (
    <section className="py-16 sm:py-20 bg-[#F4F0E8]/70 border-b border-[#C59D5F]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção com Efeito SlideDown ao Deslizar */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 space-y-3">
          <span className="reveal-slidedown inline-flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-[0.25em] text-[#C59D5F] font-display">
            <Sparkles size={14} className="shrink-0" /> Explorar estilos en Tenerife Beach
          </span>
          <h2 className="reveal-slidedown delay-100 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#062B21]">
            Nuestras Categorías de Lujo
          </h2>
          <p className="reveal-slidedown delay-200 text-sm sm:text-base text-[#062B21]/75 leading-relaxed font-sans">
            Piezas concebidas con tejidos nobles, técnicas de macramé y el refinamiento de la moda de playa brasileña.
          </p>
        </div>

        {/* Slider Deslizável no Mobile / Grid no Desktop com Efeito Dinâmico nos Cards */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 py-2 scroll-smooth"
        >
          {categoriesToShow.map((category, idx) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              style={{ transitionDelay: `${idx * 100}ms` }}
              className="reveal-card w-[82vw] max-w-[320px] sm:w-auto shrink-0 snap-center sm:snap-none group relative h-96 rounded-3xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl hover:shadow-[#C59D5F]/15 transition-all duration-500 bg-[#062B21] border border-[#C59D5F]/20 select-none"
            >
              {/* Imagem de Fundo com Zoom Suave */}
              <img
                src={category.image}
                alt={`${category.name} - Moda playa de lujo y bikinis brasileños en Tenerife, Canarias`}
                title={`${category.name} | Tenerife Beach`}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90"
                style={{ objectPosition: category.imagePosition || (category.id === 'vestidos' ? 'center 55%' : 'center top') }}
                loading="lazy"
                decoding="async"
              />

              {/* Gradiente Verde Esmeralda Escuro para Leitura Perfeita */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#042921] via-[#042921]/45 to-transparent transition-opacity duration-300 group-hover:via-[#042921]/60" />

              {/* Informações da Categoria */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-[#E5C378] mb-1 font-display">
                  Colección Exclusiva
                </span>
                <h3 className="font-display text-2xl font-bold mb-2 group-hover:text-[#E5C378] transition-colors leading-tight">
                  {category.name}
                </h3>
                <p className="text-xs text-slate-200 line-clamp-2 mb-4 leading-relaxed font-sans">
                  {category.description}
                </p>

                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FBF9F5] group-hover:translate-x-1 transition-transform">
                  <span className="font-display uppercase tracking-wider text-[11px] text-[#E5C378]">Ver Modelos</span>
                  <ArrowRight size={14} className="text-[#C59D5F]" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Indicadores de Pontos no Mobile (Sem números) */}
        <div className="flex sm:hidden justify-center items-center gap-2 pt-6">
          {categoriesToShow.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Ir a categoría ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeSlide === idx
                  ? 'w-6 h-2 bg-[#C59D5F]'
                  : 'w-2 h-2 bg-[#C59D5F]/35 hover:bg-[#C59D5F]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
