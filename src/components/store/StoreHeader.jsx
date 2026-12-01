import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, ShoppingCart, MessageCircle, Instagram, Sparkles, Search, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { STORE_CONFIG, PRODUCTS, formatPrice } from '../../data/storeData';

const MENU_ITEMS = [
  { id: 'bikinis', label: 'Bikinis', shortLabel: 'Bikinis' },
  { id: 'banadores', label: 'Bañadores', shortLabel: 'Bañadores' },
  { id: 'curvy', label: 'Colección Curvy', shortLabel: 'Curvy' },
  { id: 'accesorios', label: 'Accesorios', shortLabel: 'Accesorios' },
  { id: 'bolsos', label: 'Colección Bolsos Artesanales', shortLabel: 'Bolsos' },
  { id: 'trajes-casuales', label: 'Trajes Casuales', shortLabel: 'Trajes Casuales' },
];

export default function StoreHeader({ activeCategory, onSelectCategory }) {
  const { totalItems, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const searchResults = searchQuery.trim()
    ? PRODUCTS.filter((p) => {
        const q = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          (p.categoryLabel && p.categoryLabel.toLowerCase().includes(q))
        );
      }).slice(0, 6)
    : [];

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
      {/* 0. TOPO MOBILE: Header editorial limpo (Menu + Tenerife Beach + Busca, Carrinho, Perfil) */}
      <header className="lg:hidden sticky top-0 z-40 w-full bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#C59D5F]/25 shadow-sm">
        <div className="px-3 sm:px-4 h-14 flex items-center justify-between gap-2">
          {/* Esquerda: Menu Hambúrguer + Wordmark Tenerife Beach */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              className="p-1.5 -ml-1 text-[#062B21] hover:text-[#C59D5F] transition-colors cursor-pointer"
              aria-label="Abrir menú"
            >
              {isMobileMenuOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
            </button>

            <a
              href="./"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="flex items-baseline gap-1 text-[#062B21] select-none truncate"
              aria-label={STORE_CONFIG.name}
            >
              <span className="font-display text-base sm:text-lg font-medium tracking-[0.18em] uppercase">
                Tenerife
              </span>
              <span className="font-script text-2xl sm:text-[26px] leading-none text-[#062B21]">
                Beach
              </span>
            </a>
          </div>

          {/* Direita: Busca, Carrinho com badge e Perfil (BioLink) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsSearchOpen((v) => !v)}
              className="p-1.5 text-[#062B21] hover:text-[#C59D5F] transition-colors cursor-pointer"
              aria-label="Buscar productos"
            >
              <Search size={20} strokeWidth={1.75} />
            </button>

            <button
              onClick={openCart}
              className="relative p-1.5 text-[#062B21] hover:text-[#C59D5F] transition-colors cursor-pointer"
              aria-label="Abrir carrito"
            >
              <ShoppingCart size={20} strokeWidth={1.75} />
              <span className="absolute -top-0.5 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] text-[10px] font-black flex items-center justify-center shadow-sm">
                {totalItems}
              </span>
            </button>

            <button
              onClick={() => {
                window.location.hash = '#biolink';
              }}
              className="p-1.5 text-[#062B21] hover:text-[#C59D5F] transition-colors cursor-pointer"
              aria-label="Ver perfil y enlaces"
            >
              <User size={20} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {/* Barra de Busca Rápida Expansível */}
        {isSearchOpen && (
          <div className="px-3 pb-3 pt-1 border-t border-[#C59D5F]/15 bg-[#FBF9F5]">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#062B21]/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar bikinis, vestidos, conjuntos..."
                autoFocus
                className="w-full pl-9 pr-8 py-2 rounded-full bg-white border border-[#C59D5F]/40 text-xs text-[#062B21] placeholder:text-[#062B21]/45 focus:outline-none focus:border-[#042921]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#062B21]/50 hover:text-[#062B21]"
                  aria-label="Limpiar búsqueda"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {searchResults.length > 0 && (
              <div className="mt-2 bg-white rounded-2xl border border-[#C59D5F]/30 shadow-lg divide-y divide-[#C59D5F]/15 max-h-60 overflow-y-auto">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                      handleNavClick(item.category);
                    }}
                    className="w-full flex items-center gap-3 p-2.5 text-left hover:bg-[#FBF9F5] transition-colors cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0 border border-[#C59D5F]/25"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#062B21] truncate font-display">{item.name}</p>
                      <p className="text-[11px] text-[#C59D5F] font-semibold">{formatPrice(item.price)}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Menu Expansível Inline no Mobile (empurra o conteúdo para baixo conforme modelo) */}
        {isMobileMenuOpen && (
          <nav className="border-t border-[#C59D5F]/20 bg-[#FBF9F5] px-5 py-2 divide-y divide-[#C59D5F]/20 animate-fadeIn">
            <button
              onClick={scrollToTop}
              className="w-full text-left py-3.5 text-sm font-medium text-[#C59D5F] hover:text-[#062B21] transition-colors cursor-pointer"
            >
              Inicio
            </button>
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left py-3.5 text-sm font-medium transition-colors cursor-pointer ${
                  activeCategory === item.id
                    ? 'text-[#C59D5F] font-semibold'
                    : 'text-[#062B21] hover:text-[#C59D5F]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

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

              {MENU_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`inline-flex items-center justify-center h-10 px-3 xl:px-3.5 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    activeCategory === item.id
                      ? 'bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] shadow-md shadow-[#C59D5F]/30 scale-105'
                      : 'text-[#FBF9F5]/90 hover:text-[#E5C378] hover:bg-white/10'
                  }`}
                >
                  {item.shortLabel}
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
    </>
  );
}
