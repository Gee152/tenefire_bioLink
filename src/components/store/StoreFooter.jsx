import React, { useState } from 'react';
import { MessageCircle, Instagram, Mail, Heart, ShieldCheck, ArrowUp, X } from 'lucide-react';
import { STORE_CONFIG, CATEGORIES } from '../../data/storeData';

export default function StoreFooter({ onSelectCategory }) {
  const [legalModal, setLegalModal] = useState(null);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (catId) => {
    if (onSelectCategory) {
      onSelectCategory(catId);
    }
    const el = document.getElementById('coleccion');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer id="contacto" className="bg-[#042921] text-[#FBF9F5] pt-16 sm:pt-20 pb-28 lg:pb-12 border-t border-[#C59D5F]/25 relative overflow-hidden">
      {/* Luz dourada suave de fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-44 bg-[#C59D5F]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 sm:gap-10 lg:gap-12 pb-10">
          {/* Coluna 1: Marca com Selo Tenerife Beach */}
          <div className="reveal-slidedown col-span-2 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C59D5F] shadow-lg shadow-black/50 shrink-0">
                <img
                  src={STORE_CONFIG.logo}
                  alt={STORE_CONFIG.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-script text-2xl sm:text-3xl text-[#E5C378] leading-none pt-1">
                  Tenerife Beach
                </span>
                <span className="font-display text-[9px] uppercase tracking-[0.25em] text-[#C59D5F] font-bold mt-0.5">
                  Moda Praia · Brasileña 🇧🇷
                </span>
              </div>
            </div>
          </div>

          {/* Coluna 2: Categorias (Coluna 1 no grid mobile) */}
          <div className="reveal-slidedown delay-100 col-span-1 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#E5C378]">
              Colecciones
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-sans">
              <li>
                <button
                  onClick={() => handleCategoryClick('todos')}
                  className="hover:text-[#E5C378] transition-colors text-left"
                >
                  Todos los Modelos
                </button>
              </li>
              {CATEGORIES.filter((c) => c.id !== 'todos').map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategoryClick(cat.id)}
                    className="hover:text-[#E5C378] transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Guía y Cuidados (Coluna 2 no grid mobile) */}
          <div className="reveal-slidedown delay-200 col-span-1 space-y-4">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#E5C378]">
              Atención y Cuidados
            </h4>
            <ul className="space-y-2 text-xs text-slate-300 font-sans">
              <li>
                <span className="block font-semibold text-white">Lavado:</span>
                <span>A mano con agua fría y jabón neutro.</span>
              </li>
              <li>
                <span className="block font-semibold text-white">Secado:</span>
                <span>Secado rápido.</span>
              </li>
              <li>
                <span className="block font-semibold text-white">Vendas:</span>
                <span>Sólo trabajamos online por exclusividad Tenerife</span>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Contacto Directo (Oculto no mobile, visível a partir de md:) */}
          <div className="reveal-card delay-300 hidden md:block col-span-2 md:col-span-1 lg:col-span-1 space-y-4 pt-2 md:pt-0">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#E5C378]">
              Atención Personalizada
            </h4>
            <div className="space-y-3 text-xs text-slate-300 font-sans">
              <p>
                ¿Tienes preguntas sobre tallas o disponibilidad de piezas exclusivas?
              </p>
              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  '¡Hola Tenerife Beach! Me gustaría consultar sobre la colección.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold transition-all text-xs shadow-md w-full sm:w-auto"
              >
                <MessageCircle size={16} />
                <span>Hablar por WhatsApp</span>
              </a>
              <div className="pt-1 flex items-center gap-1.5 text-[11px] text-[#E5C378]/80 font-display">
                <ShieldCheck size={14} className="text-emerald-400" />
                <span>Calidad prémium garantizada</span>
              </div>
            </div>
          </div>
        </div>

        {/* Ícones de Redes Sociais logo acima da linha divisória */}
        <div className="pb-6 border-b border-[#C59D5F]/20 flex items-center justify-center gap-3">
          <a
            href={`https://wa.me/${STORE_CONFIG.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#25D366] text-white flex items-center justify-center transition-colors border border-white/10 shrink-0"
            title="WhatsApp"
          >
            <MessageCircle size={16} />
          </a>
          <a
            href={STORE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C59D5F] hover:text-[#042921] text-white flex items-center justify-center transition-colors border border-white/10 shrink-0"
            title="Instagram"
          >
            <Instagram size={16} />
          </a>
          <a
            href={`mailto:${STORE_CONFIG.email}`}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#C59D5F] hover:text-[#042921] text-white flex items-center justify-center transition-colors border border-white/10 shrink-0"
            title="Email"
          >
            <Mail size={16} />
          </a>
        </div>

        {/* Linha Inferior com Copyright e Botão Subir */}
        <div className="pt-8 flex flex-col items-center justify-center gap-3 text-center text-xs text-slate-400 font-sans">
          <p className="flex flex-wrap items-center justify-center gap-1">
            © {new Date().getFullYear()} {STORE_CONFIG.name} · Moda Playa Brasileña en Tenerife, Canarias, España. Hecho a mano con{' '}
            <Heart size={12} className="text-[#C59D5F]" fill="currentColor" />.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center justify-center gap-1.5 hover:text-[#E5C378] transition-colors cursor-pointer font-display uppercase tracking-wider text-[11px]"
          >
            <span>Volver arriba</span>
            <ArrowUp size={14} />
          </button>
        </div>

        {/* Pagamentos (Bizum) e Links Legais */}
        <div className="pt-6 mt-6 border-t border-[#C59D5F]/15 flex flex-col items-center gap-3 text-xs text-slate-300 font-sans">
          <div className="flex items-center justify-center gap-2.5">
            <span>También aceptamos</span>
            <span className="inline-flex items-center gap-1.5 font-sans font-extrabold tracking-tight text-base text-[#00C4C8]" aria-label="Bizum">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 17L13 5" stroke="#00C4C8" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M11 19L19 7" stroke="#00C4C8" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="6.5" cy="7.5" r="1.8" fill="#00C4C8" />
                <circle cx="17.5" cy="16.5" r="1.8" fill="#00C4C8" />
              </svg>
              <span>bizum</span>
            </span>
          </div>

          <div className="flex items-center justify-center gap-6 text-slate-400">
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-[#E5C378] transition-colors cursor-pointer"
            >
              Términos de Uso
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#E5C378] transition-colors cursor-pointer"
            >
              Política de Privacidad
            </button>
          </div>
        </div>
      </div>

      {/* Modal Rápido de Términos / Privacidad */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-[#031E17]/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-[#FBF9F5] text-[#062B21] rounded-3xl max-w-md w-full p-6 shadow-2xl border border-[#C59D5F]/40 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#C59D5F]/25 pb-3">
              <h3 className="font-display text-lg font-bold text-[#062B21]">
                {legalModal === 'terms' ? 'Términos de Uso' : 'Política de Privacidad'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-full bg-[#042921]/10 hover:bg-[#C59D5F]/30 text-[#062B21] cursor-pointer"
                aria-label="Cerrar"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[#062B21]/80 leading-relaxed font-sans">
              {legalModal === 'terms'
                ? 'Las piezas de Tenerife Beach son confeccionadas de forma artesanal y en edición limitada. Los pedidos, tallas, disponibilidad y envíos a todas las Islas Canarias y península se confirman directamente por WhatsApp o Bizum con atención personalizada.'
                : 'En Tenerife Beach respetamos tu privacidad. Los datos compartidos mediante suscripción o contacto por WhatsApp se utilizan exclusivamente para responder consultas, gestionar pedidos y enviar novedades de la tienda.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
