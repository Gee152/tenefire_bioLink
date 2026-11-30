import React, { useState, useEffect } from 'react';
import { ArrowDown, ShoppingBag, MessageCircle, Sparkles, MapPin, Truck } from 'lucide-react';
import HeroSlideshow from './HeroSlideshow';
import { STORE_CONFIG } from '../../data/storeData';

export default function StoreHero({ onViewCollection }) {
  const [scrollY, setScrollY] = useState(0);

  // Parallax suave no conteúdo textual e botões com aceleração GPU
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY < 1200) {
            setScrollY(window.scrollY);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToNext = () => {
    if (onViewCollection) {
      onViewCollection();
    } else {
      const el = document.getElementById('beneficios') || document.getElementById('coleccion');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const whatsappHeroUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    '¡Hola Tenerife Beach! ☀️ Vi su tienda online (@tenerife_beach) y me gustaría información sobre la colección de moda playa brasileña.'
  )}`;

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] sm:min-h-screen lg:min-h-[92vh] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* 1. Background com Slideshow de Imagens Únicas e Efeito Parallax */}
      <HeroSlideshow />

      {/* Espaçador invisível */}
      <div className="h-8 sm:h-12"></div>

      {/* 2. Container Central do Hero com Parallax Multiplano */}
      <div
        className="relative z-10 max-w-5xl w-full mx-auto my-auto flex flex-col items-center text-center px-4 sm:px-6 lg:px-8 py-6 will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.16}px, 0)`,
          opacity: Math.max(0, 1 - scrollY / 650),
        }}
      >
        <div className="space-y-4 sm:space-y-6 max-w-3xl">
          {/* Logo Oficial no Topo do Hero (Apenas no Mobile/Tablet, oculta no Web Desktop) */}
          <div className="flex lg:hidden justify-center">
            <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden border-[3px] border-[#C59D5F] shadow-2xl shadow-black/80 bg-[#042921] hover:scale-105 transition-transform duration-300">
              <img
                src="./logo-tenerife-beach-circle.png"
                alt={STORE_CONFIG.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Headline Principal de Lujo */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.15] sm:leading-[1.1] font-display drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]">
            Realce su Belleza con la{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DFC082] via-[#F6E6C2] to-[#C59D5F] font-black">
              Moda Praia de Lujo
            </span>{' '}
            Hecha a Mano
          </h1>

          {/* CTAs de Conversão Dourado e Verde Esmeralda */}
          <div className="pt-2 flex flex-row items-center justify-center gap-2 sm:gap-4 w-full max-w-md mx-auto">
            <button
              onClick={scrollToNext}
              className="flex-1 sm:flex-initial bg-gradient-to-r from-[#C59D5F] via-[#DFC082] to-[#B58C4B] hover:brightness-110 text-[#042921] font-black text-xs sm:text-sm px-5 sm:px-8 py-3.5 sm:py-4 rounded-full transition-all shadow-xl shadow-[#C59D5F]/35 active:scale-95 hover:scale-105 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <ShoppingBag size={17} className="shrink-0" />
              <span className="font-display uppercase tracking-wider text-xs sm:text-sm">Ver Colección</span>
            </button>

            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial bg-[#0B3E2F]/90 hover:bg-[#0E4D3A] text-[#FBF9F5] font-bold text-xs sm:text-sm px-4 sm:px-7 py-3.5 sm:py-4 rounded-full transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 border border-[#C59D5F]/50 backdrop-blur-sm whitespace-nowrap"
            >
              <MessageCircle size={17} className="shrink-0 text-[#25D366]" />
              <span className="whitespace-nowrap">Comprar en WhatsApp</span>
            </a>
          </div>

          {/* Selos de Confiança Ouro / Esmeralda */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs font-semibold text-slate-200">
            <span className="flex items-center gap-2 bg-[#042921]/80 px-4 py-1.5 rounded-full border border-[#C59D5F]/30 backdrop-blur-sm shadow-md">
              <MapPin size={14} className="text-[#E5C378]" />
              <span className="font-display text-[#E5C378] text-[11px] uppercase tracking-wider">Tienda Online en Tenerife 📍</span>
            </span>
            <span className="flex items-center gap-2 bg-[#042921]/80 px-4 py-1.5 rounded-full border border-[#C59D5F]/30 backdrop-blur-sm shadow-md">
              <Truck size={14} className="text-[#C59D5F]" />
              <span className="font-display text-[#E5C378] text-[11px] uppercase tracking-wider">Envío a Islas Canarias 🇮🇨 y Europa 📦</span>
            </span>
          </div>
        </div>
      </div>

      {/* 3. Indicador de Rolagem Inferior (Elevado para não colidir com o menu e subido 5%) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex justify-center pb-24 sm:pb-12 -translate-y-[5vh]">
        <div
          onClick={scrollToNext}
          className="w-10 h-10 rounded-full bg-[#042921]/90 hover:bg-[#C59D5F] border border-[#C59D5F]/50 flex items-center justify-center text-white cursor-pointer transition-all hover:scale-110 shadow-xl animate-bounceSlow"
          title="Ver colección artesanal"
        >
          <ArrowDown size={16} className="text-[#E5C378] hover:text-[#042921] transition-colors" />
        </div>
      </div>
    </section>
  );
}
