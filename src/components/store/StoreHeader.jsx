import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, MessageCircle, Instagram, Sparkles, Home, Layers } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { STORE_CONFIG, CATEGORIES } from '../../data/storeData';

export default function StoreHeader({ activeCategory, onSelectCategory }) {
  const { totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (categoryId) => {
    onSelectCategory(categoryId);
    setIsMobileMenuOpen(false);

    const targetEl = document.getElementById('coleccion');
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (sectionId) => {
    setIsMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. TOPO: Barra de Anúncio e Top Header (Oculto no mobile, visível a partir de lg:) */}
      <header className="hidden lg:block sticky top-0 z-40 w-full transition-all duration-300">
        {/* Barra de Anúncio de Luxo */}
        <div className="bg-[#042921] text-[#E5C378] py-2 px-4 text-center text-xs sm:text-sm font-semibold tracking-wider border-b border-[#C59D5F]/25 shadow-sm flex items-center justify-center gap-2">
          <Sparkles size={14} className="text-[#C59D5F] animate-pulse shrink-0" />
          <span className="font-display uppercase tracking-widest text-[10px] sm:text-xs line-clamp-1">
            {STORE_CONFIG.announcement}
          </span>
        </div>

        {/* Barra Superior Principal */}
        <nav
          className={`w-full transition-all duration-300 border-b ${
            isScrolled
              ? 'bg-[#0B3E2F]/95 backdrop-blur-md border-[#C59D5F]/30 shadow-xl'
              : 'bg-[#0B3E2F] border-[#C59D5F]/20'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3 sm:gap-4">
            {/* Logo Tenerife Beach - Centralizada no Mobile, à Esquerda no Desktop */}
            <div className="flex items-center justify-center w-full lg:w-auto h-full py-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTop();
                }}
                className="h-full aspect-square flex items-center justify-center group cursor-pointer"
                title={STORE_CONFIG.name}
                aria-label={STORE_CONFIG.name}
              >
                <div className="relative h-full aspect-square rounded-full overflow-hidden border-2 border-[#C59D5F] shadow-lg shadow-black/40 group-hover:scale-105 transition-transform duration-300 bg-[#042921]">
                  <img
                    src="./logo-tenerife-beach-circle.png"
                    alt={STORE_CONFIG.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </a>
            </div>

            {/* Desktop Categories Navigation */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 flex-1 justify-center max-w-4xl mx-2">
              <button
                onClick={() => handleNavClick('todos')}
                className={`inline-flex items-center justify-center h-10 px-3.5 xl:px-4 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  activeCategory === 'todos' || !activeCategory
                    ? 'bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] shadow-md shadow-[#C59D5F]/30 scale-105'
                    : 'text-[#FBF9F5]/90 hover:text-[#E5C378] hover:bg-white/10'
                }`}
              >
                Colección
              </button>

              {CATEGORIES.filter((c) => c.id !== 'todos').map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleNavClick(cat.id)}
                  className={`inline-flex items-center justify-center h-10 px-3 xl:px-3.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] shadow-md shadow-[#C59D5F]/30 scale-105'
                      : 'text-[#FBF9F5]/90 hover:text-[#E5C378] hover:bg-white/10'
                  }`}
                >
                  {cat.name.split('&')[0].trim()}
                </button>
              ))}

              <button
                onClick={() => scrollToSection('testimonios')}
                className="inline-flex items-center justify-center h-10 px-3 xl:px-4 rounded-full text-xs font-bold tracking-wider uppercase text-[#FBF9F5]/90 hover:text-[#E5C378] hover:bg-white/10 transition-all cursor-pointer whitespace-nowrap"
              >
                Opiniones
              </button>

              <button
                onClick={() => scrollToSection('contacto')}
                className="inline-flex items-center justify-center h-10 px-3 xl:px-4 rounded-full text-xs font-bold tracking-wider uppercase text-[#FBF9F5]/90 hover:text-[#E5C378] hover:bg-white/10 transition-all cursor-pointer whitespace-nowrap"
              >
                Contacto
              </button>
            </div>

            {/* Desktop Right Actions: Instagram, WhatsApp & Cart */}
            <div className="hidden lg:flex items-center gap-2 sm:gap-2.5 shrink-0">
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full text-xs font-bold text-[#E5C378] bg-white/10 hover:bg-white/15 border border-[#C59D5F]/30 transition-colors cursor-pointer whitespace-nowrap"
                title="Instagram @tenerife_beach"
              >
                <Instagram size={15} />
                <span>@tenerife_beach</span>
              </a>

              <a
                href={`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
                  '¡Hola Tenerife Beach! Me gustaría consultar sobre sus piezas de moda playa brasileña.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full text-xs font-bold text-[#E5C378] bg-white/10 hover:bg-white/15 border border-[#C59D5F]/30 transition-colors cursor-pointer whitespace-nowrap"
                title="Hablar por WhatsApp"
              >
                <MessageCircle size={15} className="text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              <button
                onClick={openCart}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] hover:brightness-110 font-black text-xs shadow-lg shadow-[#C59D5F]/30 transition-all duration-200 active:scale-95 cursor-pointer group whitespace-nowrap"
                aria-label="Abrir carrito de compras"
              >
                <ShoppingBag size={16} className="group-hover:scale-105 transition-transform" />
                <span className="uppercase tracking-wider font-display">Tu Carrito</span>
                {totalItems > 0 && (
                  <span className="bg-[#042921] text-[#E5C378] text-[10px] font-black px-1.5 py-0.5 rounded-full border border-[#C59D5F]">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* 2. MENU GAVETA MOBILE (Slide-up Bottom Drawer quando clica em Menú) */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#031E17]/85 backdrop-blur-sm flex flex-col justify-end animate-fadeIn"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="bg-[#072E23] border-t-2 border-[#C59D5F] rounded-t-3xl p-5 pb-24 shadow-2xl space-y-4 max-h-[80vh] overflow-y-auto animate-slideUp"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#C59D5F]/20 pb-3">
              <span className="font-display text-sm font-bold uppercase tracking-wider text-[#E5C378] flex items-center gap-2">
                <Sparkles size={15} className="text-[#C59D5F]" />
                Explorar Colecciones
              </span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1.5 rounded-full bg-white/10 text-[#E5C378] hover:text-white"
                aria-label="Cerrar menú"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={() => handleNavClick('todos')}
                className={`text-left px-3.5 py-3 rounded-2xl text-xs font-bold uppercase transition-all ${
                  activeCategory === 'todos' || !activeCategory
                    ? 'bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] shadow-md'
                    : 'bg-white/10 text-white hover:bg-white/15'
                }`}
              >
                Todos los Modelos
              </button>
              {CATEGORIES.filter((c) => c.id !== 'todos').map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleNavClick(cat.id)}
                  className={`text-left px-3.5 py-3 rounded-2xl text-xs font-bold uppercase transition-all ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/15'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-[#C59D5F]/20 flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('testimonios')}
                className="text-left px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-200 hover:text-[#E5C378] bg-white/5"
              >
                ★ Opiniones de Clientas
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="text-left px-3.5 py-2.5 rounded-xl text-xs font-medium text-slate-200 hover:text-[#E5C378] bg-white/5"
              >
                📍 Envíos y Atención Tenerife Beach
              </button>
              <a
                href={STORE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#E5C378] bg-white/5 hover:bg-white/10"
              >
                <Instagram size={14} />
                <span>Instagram @tenerife_beach</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 3. BARRA DE NAVEGAÇÃO INFERIOR NO MOBILE */}
      <div
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#042921] border-t border-[#C59D5F]/35 shadow-[0_-4px_25px_rgba(0,0,0,0.5)] select-none"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-4 h-16 max-w-md mx-auto items-center px-2">
          {/* 1. Menú / Categorias */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`flex flex-col items-center justify-center h-full transition-colors ${
              isMobileMenuOpen ? 'text-[#E5C378]' : 'text-slate-300 hover:text-[#E5C378]'
            }`}
            aria-label="Abrir menú de categorías"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            <span className="text-[10px] font-display uppercase tracking-wider font-bold mt-1">
              Menú
            </span>
          </button>

          {/* 2. Colección */}
          <button
            onClick={() => {
              const el = document.getElementById('coleccion');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center justify-center h-full text-slate-300 hover:text-[#E5C378] transition-colors"
            aria-label="Ver colección"
          >
            <Sparkles size={19} className="text-[#C59D5F]" />
            <span className="text-[10px] font-display uppercase tracking-wider font-bold mt-1">
              Colección
            </span>
          </button>

          {/* 3. Inicio */}
          <button
            onClick={scrollToTop}
            className="flex flex-col items-center justify-center h-full text-slate-300 hover:text-[#E5C378] transition-colors cursor-pointer group"
            aria-label="Volver al inicio"
          >
            <Home size={20} className="text-[#C59D5F] group-hover:scale-110 transition-transform" />
            <span className="text-[10px] font-display uppercase tracking-wider font-bold text-[#E5C378] mt-1">
              Inicio
            </span>
          </button>

          {/* 4. Carrito de Compras */}
          <button
            onClick={openCart}
            className="flex flex-col items-center justify-center h-full text-slate-300 hover:text-[#E5C378] transition-colors relative"
            aria-label="Abrir carrito"
          >
            <div className="relative">
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[10px] font-display uppercase tracking-wider font-bold mt-1">
              Carrito
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
