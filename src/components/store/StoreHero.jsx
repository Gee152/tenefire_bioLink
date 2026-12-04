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
          {/* Texto Editorial em Brittany Signature (substituindo a logo) */}
          <div className="flex flex-col items-center justify-center text-center select-none px-2">
            <h1
              className="text-white text-5xl sm:text-7xl lg:text-9xl font-normal leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]"
              style={{ fontFamily: "'Brittany Signature', 'Allura', cursive" }}
            >
              Tenerife Beach
            </h1>
            <p className="mt-2 text-white/95 font-display text-xs sm:text-sm uppercase tracking-[0.35em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
              Moda Brasileña
            </p>
          </div>
        </div>
      </div>

      {/* 3. Selos de Confiança na Base do Hero (texto livre sem bordas/fundo) */}
      <div className="relative z-10 max-w-3xl w-full mx-auto px-4 sm:px-4 pb-30 sm:pb-12 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-3 sm:gap-8 text-xs font-semibold text-[#FBF9F5]">
        <span className="flex items-center justify-center gap-1.5 sm:gap-2 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          <MapPin size={14} className="text-[#E5C378] shrink-0" />
          <span className="font-display text-[#E5C378] text-[10px] sm:text-xs uppercase tracking-wider leading-tight">
            Tienda Online en Tenerife 📍
          </span>
        </span>
        <span className="flex items-center justify-center gap-1.5 sm:gap-2 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
          <Truck size={14} className="text-[#E5C378] shrink-0" />
          <span className="font-display text-[#E5C378] text-[10px] sm:text-xs uppercase tracking-wider leading-tight">
            Envío a todas Islas Canarias 🇮🇨 y península 📦
          </span>
        </span>
      </div>
    </section>
  );
}
