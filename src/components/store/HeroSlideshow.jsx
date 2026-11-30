import React, { useState, useEffect } from 'react';

export const HERO_SLIDES = [
  {
    id: 1,
    image: './slides/slide-1-piscinas-naturais.jpg',
    alt: 'Piscinas naturais de águas cristalinas e barcos coloridos do Nordeste',
    title: 'Piscinas Naturais & Recifes',
  },
  {
    id: 2,
    image: './slides/slide-2-coqueiral-reflexo.jpg',
    alt: 'Coqueirais tropicais com reflexo dourado do sol na areia',
    title: 'Coqueirais & Brisa Tropical',
  },
  {
    id: 3,
    image: './slides/slide-3-praia-paradisica.jpg',
    alt: 'Praia paradisíaca de areia dourada e coqueiros do Nordeste',
    title: 'Praia Paradisíaca do Nordeste',
  },
];

export default function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [offsetY, setOffsetY] = useState(0);

  // Efeito Parallax GPU-acelerado de 60/120fps com requestAnimationFrame
  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Limita o parallax à área visível do hero para máxima performance
          if (window.scrollY < 1200) {
            setOffsetY(window.scrollY * 0.38);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Transição automática a cada 5.5 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden select-none group pointer-events-none">
      {/* Container com folga vertical para o movimento Parallax sem cortes */}
      <div
        className="absolute inset-x-0 -top-16 -bottom-16 will-change-transform"
        style={{
          transform: `translate3d(0, ${offsetY}px, 0)`,
        }}
      >
        {/* Imagens em Slides com Efeito Crossfade e Suave Zoom Ken Burns */}
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </div>
          );
        })}
      </div>

      {/* Camada de Gradiente Verde Esmeralda & Escuro para Contraste e Legibilidade do Texto */}
      <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#031E17]/92 via-[#031E17]/50 to-[#031E17]/70 pointer-events-none" />

      {/* Vignettes superior e inferior */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#031E17]/80 to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#031E17] via-[#031E17]/40 to-transparent z-20 pointer-events-none" />
    </div>
  );
}
