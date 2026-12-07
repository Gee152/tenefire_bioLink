import React, { useState, useRef, useEffect } from 'react';
import { Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../../data/storeData';

export default function StoreTestimonials() {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollPosition = container.scrollLeft;
      const cardWidth = container.firstElementChild ? container.firstElementChild.offsetWidth + 20 : 300;
      const index = Math.round(scrollPosition / cardWidth);
      setActiveSlide(Math.min(TESTIMONIALS.length - 1, Math.max(0, index)));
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

  // Auto-play no carrossel mobile a cada 15 segundos reiniciando ao chegar no último
  useEffect(() => {
    if (TESTIMONIALS.length <= 1) return undefined;
    const interval = setInterval(() => {
      if (typeof window === 'undefined' || window.innerWidth >= 768 || !scrollRef.current) return;
      setActiveSlide((prev) => {
        const nextIdx = (prev + 1) % TESTIMONIALS.length;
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
  }, []);

  return (
    <section id="testimonios" className="py-16 sm:py-24 bg-[#F4F0E8]/70 border-b border-[#C59D5F]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho com Efeito SlideDown ao Deslizar */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
          <span className="reveal-slidedown inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.25em] text-[#C59D5F] font-display">
            <Sparkles size={14} /> Opiniones Reales
          </span>
          <h2 className="reveal-slidedown delay-100 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#062B21]">
            Lo Que Dicen Nuestras Clientas
          </h2>
          <p className="reveal-slidedown delay-200 text-sm sm:text-base text-[#062B21]/75 leading-relaxed font-sans">
            Experiencias de mujeres que lucen la elegancia de Tenerife Beach en las playas y resorts más exclusivos.
          </p>
        </div>

        {/* Slider no Mobile / Grid no Desktop com Efeito nos Cards */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory md:snap-none scrollbar-none -mx-4 px-[8vw] md:mx-0 md:px-0 py-2 scroll-smooth"
        >
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={item.id}
              style={{ transitionDelay: `${idx * 120}ms` }}
              className="reveal-card w-[84vw] max-w-[340px] md:w-auto shrink-0 snap-center md:snap-none bg-white p-7 sm:p-8 rounded-3xl border border-[#C59D5F]/25 shadow-sm hover:shadow-xl hover:shadow-[#C59D5F]/10 transition-all flex flex-col justify-between items-center text-center relative select-none"
            >
              <Quote className="text-[#C59D5F]/15 absolute top-6 right-6 w-12 h-12" />

              <div className="space-y-4 relative z-10 flex flex-col items-center">
                {/* Estrelas em Ouro */}
                <div className="flex justify-center text-[#C59D5F]">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>

                {/* Comentário */}
                <p className="text-sm text-[#062B21]/80 leading-relaxed italic font-sans text-center">
                  "{item.comment}"
                </p>
              </div>

              {/* Autor e Produto */}
              <div className="pt-6 border-t border-[#C59D5F]/20 mt-6 w-full flex flex-col items-center gap-2">
                <div className="flex flex-col items-center">
                  <h4 className="font-display font-bold text-sm text-[#062B21] flex items-center justify-center gap-1.5">
                    {item.name}
                    <CheckCircle2 size={13} className="text-emerald-600" title="Compra verificada" />
                  </h4>
                  <span className="text-[11px] text-[#062B21]/60 font-sans">{item.city}</span>
                </div>

                <span className="text-[10px] font-bold text-[#042921] bg-[#C59D5F]/20 border border-[#C59D5F]/40 px-2.5 py-1 rounded-full font-display">
                  {item.product}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Indicadores de Pontos no Mobile (Sem números) */}
        <div className="flex md:hidden justify-center items-center gap-2 pt-6">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Ir al testimonio ${idx + 1}`}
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
