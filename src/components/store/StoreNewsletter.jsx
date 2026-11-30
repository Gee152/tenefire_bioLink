import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Quote, Camera, Heart } from 'lucide-react';

// Coloca aquí la ruta de la foto de la autora cuando esté lista (ej: '/autora-tenerife-beach.jpg')
const AUTHOR_PHOTO_URL = '';

export default function StoreNewsletter() {
  const [parallaxY, setParallaxY] = useState(0);
  const sectionRef = useRef(null);

  // Parallax de profundidade na seção da Autora com requestAnimationFrame
  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            // Calcula o deslocamento apenas quando próximo da tela
            if (rect.top < window.innerHeight && rect.bottom > 0) {
              const centerOffset = rect.top - window.innerHeight / 2;
              setParallaxY(centerOffset * 0.22);
            }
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
      id="autora"
      ref={sectionRef}
      className="py-24 sm:py-28 bg-[#0B3E2F] text-white relative overflow-hidden border-b border-[#C59D5F]/20"
    >
      {/* Camada de Foto Tropical com Movimento Parallax Fluido */}
      <div
        className="absolute inset-x-0 -top-28 -bottom-28 will-change-transform pointer-events-none opacity-20"
        style={{
          transform: `translate3d(0, ${parallaxY}px, 0)`,
        }}
      >
        <img
          src="./slides/slide-2-coqueiral-reflexo.jpg"
          alt="Brisa tropical"
          className="w-full h-full object-cover object-center"
          loading="lazy"
        />
      </div>

      {/* Detalhes de iluminação dourada e esmeralda */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C59D5F]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#042921]/80 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
        {/* Cabeçalho da Seção */}
        <div className="text-center space-y-4">
          <h2 className="reveal-slidedown delay-100 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FBF9F5]">
            El Alma Detrás de Tenerife Beach
          </h2>
        </div>

        {/* Card de Depoimento da Autora da Marca */}
        <div className="reveal-card delay-200 bg-[#042921]/80 backdrop-blur-md border border-[#C59D5F]/40 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-10">
            {/* Espaço Circular para Foto da Autora da Marca */}
            <div className="shrink-0 flex flex-col items-center gap-2.5">
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-[3px] border-[#C59D5F] shadow-2xl shadow-black/60 bg-gradient-to-br from-[#0B3E2F] to-[#031E17] relative flex flex-col items-center justify-center group">
                {AUTHOR_PHOTO_URL ? (
                  <img
                    src={AUTHOR_PHOTO_URL}
                    alt="Fundadora de Tenerife Beach"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4 space-y-2">
                    <div className="w-12 h-12 rounded-full bg-[#C59D5F]/15 border border-[#C59D5F]/40 flex items-center justify-center text-[#E5C378]">
                      <Camera size={22} />
                    </div>
                    <span className="font-display text-[10px] uppercase tracking-[0.2em] text-[#E5C378]/80 font-bold leading-tight">
                      Foto de la Autora
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Div para Texto / História e Depoimento Inspirador */}
            <div className="flex-1 text-center md:text-left space-y-4 relative">
              <Quote className="text-[#C59D5F]/25 w-10 h-10 mx-auto md:mx-0" />

              <div className="space-y-3 text-sm sm:text-base text-slate-200 leading-relaxed font-sans italic">
                <p>
                  "Tenerife Beach nació de mi sueño de unir la esencia solar, la feminidad y la artesanía auténtica de las playas de Brasil con la belleza luminosa de las Islas Canarias. Cada bikini, vestido y detalle en macramé está pensado para que te sientas única, segura y radiante bajo el sol."
                </p>
                <p className="text-xs sm:text-sm text-slate-300 not-italic">
                  Selecciono personalmente tejidos nobles y cortes anatómicos que realzan la silueta natural, cuidando cada costura a mano para ofrecer piezas exclusivas de edición limitada.
                </p>
              </div>

              <div className="pt-4 border-t border-[#C59D5F]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-[#E5C378]">
                    Cassandra Vasconcelos
                  </h3>
                  <p className="text-xs text-slate-300 font-sans">
                    Fundadora & Directora Creativa · Tenerife Beach
                  </p>
                </div>
                <span className="inline-flex items-center justify-center gap-1.5 text-[11px] font-display uppercase tracking-wider text-[#C59D5F] bg-[#0B3E2F]/90 px-3.5 py-1.5 rounded-full border border-[#C59D5F]/30 self-center sm:self-auto">
                  <Heart size={12} fill="currentColor" /> Hecho con pasión
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
