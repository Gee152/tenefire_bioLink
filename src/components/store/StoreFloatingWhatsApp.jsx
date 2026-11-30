import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { STORE_CONFIG } from '../../data/storeData';

export default function StoreFloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 800);

    const tooltipTimer = setTimeout(() => {
      setShowTooltip(true);
    }, 2800);

    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
    };
  }, []);

  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    '¡Hola Tenerife Beach! ☀️👙 Me gustaría consultar sobre modelos, tallas y envíos.'
  )}`;

  return (
    <aside
      aria-label="Atención al cliente por WhatsApp"
      className={`hidden lg:flex fixed bottom-6 right-6 z-40 items-center gap-3 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      {/* Balão de Dica / Tooltip em Verde Esmeralda & Ouro */}
      <div
        className={`hidden sm:flex items-center gap-2.5 bg-[#042921]/95 text-[#FBF9F5] pl-4 pr-2.5 py-2.5 rounded-2xl shadow-2xl border border-[#C59D5F]/50 backdrop-blur-md transition-all duration-300 select-none ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3 pointer-events-none'
        }`}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col text-left group"
        >
          <span className="text-[10px] text-emerald-400 font-extrabold uppercase tracking-wider flex items-center gap-1.5 font-display">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Asesoría Online · Tenerife Beach
          </span>
          <span className="text-xs font-bold text-white group-hover:text-[#E5C378] transition-colors font-sans">
            ¿Dudas con tu talla? Escríbenos
          </span>
        </a>
        <button
          type="button"
          onClick={() => setShowTooltip(false)}
          className="text-white/60 hover:text-white text-base leading-none p-1 cursor-pointer transition-colors"
          title="Cerrar mensaje"
          aria-label="Cerrar mensaje"
        >
          <X size={15} />
        </button>
      </div>

      {/* Botão Flutuante */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar a Tenerife Beach por WhatsApp"
        title="Contactar a Tenerife Beach por WhatsApp"
        className="relative group flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-[#128C7E] via-[#25D366] to-[#25D366] text-white shadow-2xl shadow-emerald-950/40 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border-2 border-[#C59D5F]/60"
      >
        {/* Radar Ping */}
        <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping pointer-events-none"></span>

        {/* Status Online */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-white rounded-full shadow-sm"></span>

        <MessageCircle size={28} className="relative z-10 drop-shadow group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </aside>
  );
}
