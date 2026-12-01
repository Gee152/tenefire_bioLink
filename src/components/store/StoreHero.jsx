import React, { useState, useEffect } from 'react';
import { Sparkles, MapPin, Truck } from 'lucide-react';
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

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] sm:min-h-screen lg:min-h-[92vh] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* 1. Background com Slideshow de Imagens Únicas e Efeito Parallax */}
      <HeroSlideshow />

      {/* Espaçador invisível (apenas no desktop) */}
      <div className="hidden lg:block h-4"></div>

      {/* 2. Container Central do Hero com Parallax Multiplano */}
      <div
        className="relative z-10 max-w-5xl w-full mx-auto mt-[15vh] mb-auto lg:my-auto flex flex-col items-center text-center px-4 sm:px-6 lg:px-8 pt-2 pb-6 lg:py-4 will-change-transform"
        style={{
          transform: `translate3d(0, ${scrollY * 0.16}px, 0)`,
          opacity: Math.max(0, 1 - scrollY / 650),
        }}
      >
        <div className="space-y-0 max-w-3xl lg:-translate-y-[40%]">
          {/* Logo Oficial no Topo do Hero (Mobile, Tablet e Desktop, +25%) */}
          <div className="flex justify-center">
            <div className="w-[200px] h-[200px] sm:w-[220px] sm:h-[220px] lg:w-[260px] lg:h-[260px] rounded-full overflow-hidden border-[3px] border-[#C59D5F] shadow-2xl shadow-black/80 bg-[#042921] hover:scale-105 transition-transform duration-300">
              <img
                src="./logo-tenerife-beach-circle.png"
                alt={STORE_CONFIG.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Selos de Confiança (5% de distância da logo) */}
          <div className="mt-[5vh] grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center gap-2 sm:gap-4 w-full max-w-2xl mx-auto text-xs font-semibold text-slate-200">
            <span className="flex items-center justify-center gap-1.5 sm:gap-2 bg-[#042921]/80 px-2.5 sm:px-4 py-2 sm:py-1.5 rounded-full backdrop-blur-sm shadow-md text-center">
              <MapPin size={13} className="text-[#E5C378] shrink-0" />
              <span className="font-display text-[#E5C378] text-[9px] sm:text-[11px] uppercase tracking-wider leading-tight">
                Tienda Online en Tenerife 📍
              </span>
            </span>
            <span className="flex items-center justify-center gap-1.5 sm:gap-2 bg-[#042921]/80 px-2.5 sm:px-4 py-2 sm:py-1.5 rounded-full backdrop-blur-sm shadow-md text-center">
              <Truck size={13} className="text-[#C59D5F] shrink-0" />
              <span className="font-display text-[#E5C378] text-[9px] sm:text-[11px] uppercase tracking-wider leading-tight">
                Envío a todas Islas Canarias 🇮🇨 y península 📦
              </span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
