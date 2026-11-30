import React, { useState, useRef } from 'react';
import { Truck, Sparkles, MessageSquare, ShieldCheck } from 'lucide-react';

const iconMap = {
  Truck: Truck,
  Sparkles: Sparkles,
  MessageSquare: MessageSquare,
  ShieldCheck: ShieldCheck,
};

const PILLARS = [
  {
    icon: 'Truck',
    title: 'Envíos a Canarias y España',
    description: 'Entrega rápida a Tenerife, todas las Islas Canarias y Península con empaque prémium protector.',
  },
  {
    icon: 'Sparkles',
    title: 'Auténtico Lujo Brasileño',
    description: 'Confección manual con macramé, pedrería fina y cortes anatómicos que realzan tu figura.',
  },
  {
    icon: 'MessageSquare',
    title: 'Atención Local en Tenerife',
    description: 'Asesoría de estilo y guía de tallas personalizada directamente por WhatsApp desde Canarias.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Garantía de Satisfacción',
    description: 'Calidad comprobada, piezas exclusivas de edición limitada y cambios ágiles.',
  },
];

export default function StoreTrustBar() {
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef(null);

  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollPosition = container.scrollLeft;
      const cardWidth = container.firstElementChild ? container.firstElementChild.offsetWidth + 16 : 280;
      const index = Math.round(scrollPosition / cardWidth);
      setActiveSlide(Math.min(PILLARS.length - 1, Math.max(0, index)));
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

  return (
    <section id="beneficios" className="bg-[#FBF9F5] border-b border-[#C59D5F]/20 py-10 sm:py-12 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Slider no Mobile / Grid no Desktop */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 py-2 scroll-smooth"
        >
          {PILLARS.map((pillar, idx) => {
            const IconComponent = iconMap[pillar.icon] || Sparkles;
            return (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 80}ms` }}
                className="reveal-card w-[80vw] max-w-[300px] sm:w-auto shrink-0 snap-center sm:snap-none flex items-start gap-4 p-5 rounded-2xl bg-white border border-[#C59D5F]/25 hover:border-[#C59D5F] transition-all duration-300 hover:shadow-lg hover:shadow-[#C59D5F]/10 group select-none shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0B3E2F] text-[#E5C378] flex items-center justify-center shrink-0 group-hover:bg-gradient-to-tr group-hover:from-[#C59D5F] group-hover:to-[#DFC082] group-hover:text-[#042921] transition-all duration-300 shadow-md group-hover:scale-105">
                  <IconComponent size={22} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm sm:text-base text-[#062B21] transition-colors group-hover:text-[#C59D5F]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#062B21]/75 leading-relaxed font-sans">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Indicadores de Pontos no Mobile (Sem números) */}
        <div className="flex sm:hidden justify-center items-center gap-2 pt-4">
          {PILLARS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSlide(idx)}
              aria-label={`Ir al beneficio ${idx + 1}`}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeSlide === idx
                  ? 'w-5 h-2 bg-[#C59D5F]'
                  : 'w-2 h-2 bg-[#C59D5F]/35 hover:bg-[#C59D5F]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
