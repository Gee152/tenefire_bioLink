import React, { useState, useEffect } from 'react';
import {
  Instagram,
  MessageCircle,
  ShoppingBag,
  Share2,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Sun,
  Moon,
  X,
  ExternalLink,
  Sparkles,
  Ruler,
  Truck,
  ShieldCheck,
  Heart,
  Store,
} from 'lucide-react';
import { STORE_CONFIG, PRODUCTS, formatPrice } from '../../data/storeData';

/**
 * Página BioLink Editorial (layout inspirado no projeto tenefire_bioLink)
 * utilizando 100% da identidade visual, dados e imagens já existentes na loja Tenerife Beach.
 */
export default function StoreBioLink({ onNavigateToStore }) {
  const [theme, setTheme] = useState('light');
  const isDark = theme === 'dark';

  // Modais: null | 'edicion-limitada' | 'coleccion'
  const [activeCatalogType, setActiveCatalogType] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [likes, setLikes] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  // Touch swipe para o carrossel do modal
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const limitedEditionProducts = PRODUCTS.filter((p) => p.category === 'edicion-limitada');
  const currentCatalogProducts =
    activeCatalogType === 'edicion-limitada' ? limitedEditionProducts : PRODUCTS;
  const currentProduct =
    currentCatalogProducts[activeSlide] || currentCatalogProducts[0] || PRODUCTS[0];
  const currentProductImages =
    currentProduct?.images && currentProduct.images.length > 0
      ? currentProduct.images
      : [currentProduct?.image].filter(Boolean);
  const safeImageIndex = Math.min(activeImageIndex, Math.max(0, currentProductImages.length - 1));
  const currentImage = currentProductImages[safeImageIndex] || currentProduct?.image;

  const isCatalogModalOpen = Boolean(activeCatalogType);

  useEffect(() => {
    const isAnyModalOpen = isCatalogModalOpen || isSizeGuideOpen;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveCatalogType(null);
        setIsSizeGuideOpen(false);
      } else if (isCatalogModalOpen) {
        if (e.key === 'ArrowLeft') handlePrevSlide();
        if (e.key === 'ArrowRight') handleNextSlide();
      }
    };

    if (isAnyModalOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCatalogModalOpen, isSizeGuideOpen, activeSlide, safeImageIndex, currentCatalogProducts.length]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2800);
  };

  const getWhatsAppUrl = (text) =>
    `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${STORE_CONFIG.name} · ${STORE_CONFIG.tagline}`,
          text: STORE_CONFIG.bioText,
          url: window.location.href,
        });
      } catch {
        // Share dismissed
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('¡Enlace copiado al portapapeles!');
    }
  };

  const handlePrevSlide = () => {
    if (safeImageIndex > 0) {
      setActiveImageIndex((prev) => prev - 1);
    } else {
      const prevIdx = activeSlide === 0 ? currentCatalogProducts.length - 1 : activeSlide - 1;
      const prevModel = currentCatalogProducts[prevIdx];
      const prevImgs = prevModel?.images?.length ? prevModel.images : [prevModel?.image];
      setActiveSlide(prevIdx);
      setActiveImageIndex(prevImgs.length - 1);
    }
  };

  const handleNextSlide = () => {
    if (safeImageIndex < currentProductImages.length - 1) {
      setActiveImageIndex((prev) => prev + 1);
    } else {
      setActiveSlide((prev) => (prev === currentCatalogProducts.length - 1 ? 0 : prev + 1));
      setActiveImageIndex(0);
    }
  };

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 45) handleNextSlide();
    else if (distance < -45) handlePrevSlide();
  };

  const primaryLinks = [
    {
      id: 'tienda-online',
      name: 'Tienda Online Oficial',
      actionText: 'Explorar toda la web con carrito y filtros',
      badgeColor: 'gold',
      icon: Store,
      onClick: () => {
        if (onNavigateToStore) onNavigateToStore();
        else window.location.href = './';
      },
    },
    {
      id: 'edicion-limitada',
      name: 'Colección exclusiva · Edición limitada',
      actionText: `Ver ${limitedEditionProducts.length} piezas exclusivas de edición limitada`,
      badgeColor: 'emerald',
      icon: Sparkles,
      onClick: () => {
        setActiveCatalogType('edicion-limitada');
        setActiveSlide(0);
        setActiveImageIndex(0);
      },
    },
    {
      id: 'coleccion-completa',
      name: 'Colección Completa',
      actionText: `Ver ${PRODUCTS.length} modelos artesanales brasileños`,
      badgeColor: 'emerald',
      icon: ShoppingBag,
      onClick: () => {
        setActiveCatalogType('coleccion');
        setActiveSlide(0);
        setActiveImageIndex(0);
      },
    },
    {
      id: 'whatsapp-vip',
      name: 'Atención VIP WhatsApp',
      actionText: 'Hablar con una asesora de estilo ahora',
      badgeColor: 'gold',
      icon: MessageCircle,
      isExternal: true,
      href: getWhatsAppUrl(
        '¡Hola Tenerife Beach! Vengo del enlace de la bio y quiero hablar con una asesora para elegir mis piezas.'
      ),
    },
    {
      id: 'guia-tallas',
      name: 'Guía de Tallas Adaptativas',
      actionText: 'Descubre cómo visten nuestras tallas (38 a 48)',
      badgeColor: 'gold',
      icon: Ruler,
      onClick: () => setIsSizeGuideOpen(true),
    },
    {
      id: 'envios-tenerife',
      name: 'Envío a todas Islas Canarias y península',
      actionText: 'Entrega rápida 24/72h con empaque prémium',
      badgeColor: 'emerald',
      icon: Truck,
      isExternal: true,
      href: getWhatsAppUrl(
        '¡Hola! Me gustaría consultar cómo funcionan los envíos a todas Islas Canarias y península.'
      ),
    },
  ];

  const isCurrentLiked = Boolean(likes[currentProduct?.id]);

  return (
    <div
      className={`min-h-screen min-h-[100dvh] transition-colors duration-500 flex flex-col items-center justify-start sm:justify-center sm:py-8 px-0 sm:px-4 relative overflow-x-hidden selection:bg-[#C59D5F] selection:text-[#042921] ${
        !isDark ? 'bg-[#F2EDE2]' : 'bg-[#031E17]'
      }`}
    >
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-6 z-50 animate-bounce bg-[#042921] text-[#E5C378] border border-[#C59D5F]/50 px-5 py-2.5 rounded-full shadow-2xl text-xs font-bold tracking-wide flex items-center gap-2">
          <Sparkles size={14} className="text-[#C59D5F]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Frame Editorial Mobile (Layout inspirado em tenefire_bioLink com identidade Tenerife Beach) */}
      <div
        className={`w-full max-w-md min-h-screen min-h-[100dvh] sm:min-h-0 sm:h-auto sm:my-auto sm:rounded-[36px] overflow-hidden flex flex-col justify-between transition-all duration-500 relative flex-1 sm:flex-initial ${
          !isDark
            ? 'bg-[#FBF9F5] text-[#062B21] shadow-[0_20px_60px_rgba(4,41,33,0.16)] sm:border sm:border-[#C59D5F]/30'
            : 'bg-[#042921] text-[#FBF9F5] shadow-[0_25px_70px_rgba(0,0,0,0.85)] sm:border sm:border-[#C59D5F]/30'
        }`}
      >
        {/* Barra Flutuante Superior (Tema e Compartilhar) */}
        <div className="absolute top-4 inset-x-4 z-30 flex items-center justify-between pointer-events-auto">
          <button
            onClick={() => (onNavigateToStore ? onNavigateToStore() : (window.location.href = './'))}
            className={`px-3 py-2 rounded-full transition-all shadow-md active:scale-95 flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider cursor-pointer ${
              !isDark
                ? 'bg-[#FBF9F5]/90 hover:bg-white text-[#062B21] border border-[#C59D5F]/40'
                : 'bg-[#042921]/85 hover:bg-[#0B3E2F] text-[#E5C378] border border-[#C59D5F]/40'
            }`}
          >
            <Store size={14} className="text-[#C59D5F]" />
            <span>Tienda</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`p-2.5 rounded-full transition-all shadow-md active:scale-95 flex items-center justify-center cursor-pointer ${
                !isDark
                  ? 'bg-[#FBF9F5]/90 hover:bg-white text-[#062B21] border border-[#C59D5F]/40'
                  : 'bg-[#042921]/85 hover:bg-[#0B3E2F] text-[#E5C378] border border-[#C59D5F]/40'
              }`}
              title={!isDark ? 'Cambiar a Modo Esmeralda Noche' : 'Cambiar a Modo Crema'}
              aria-label="Cambiar tema"
            >
              {!isDark ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              onClick={handleShare}
              className={`p-2.5 rounded-full transition-all shadow-md active:scale-95 flex items-center justify-center cursor-pointer ${
                !isDark
                  ? 'bg-[#FBF9F5]/90 hover:bg-white text-[#062B21] border border-[#C59D5F]/40'
                  : 'bg-[#042921]/85 hover:bg-[#0B3E2F] text-[#E5C378] border border-[#C59D5F]/40'
              }`}
              title="Compartir Perfil"
              aria-label="Compartir perfil"
            >
              <Share2 size={16} />
            </button>
          </div>
        </div>

        {/* 1. Topo Editorial: Foto Tropical com Fade Orgânico */}
        <div className="relative w-full h-[350px] sm:h-[400px] overflow-hidden select-none shrink-0">
          <img
            src="./slides/slide-1-piscinas-naturais.jpg"
            alt="Tenerife Beach - Moda Playa Brasileña"
            className="w-full h-full object-cover object-center scale-105"
          />
          <div
            className={`absolute inset-x-0 bottom-0 h-48 pointer-events-none ${
              !isDark
                ? 'bg-gradient-to-t from-[#FBF9F5] via-[#FBF9F5]/90 via-45% to-transparent'
                : 'bg-gradient-to-t from-[#042921] via-[#042921]/90 via-45% to-transparent'
            }`}
          />
        </div>

        {/* 2. Conteúdo Principal Sobreposto */}
        <div className="relative z-10 px-4 sm:px-6 -mt-[260px] sm:-mt-[290px] pb-6 flex-1 flex flex-col justify-between">
          <div className="space-y-4">
            {/* Bloco de Marca */}
            <div className="text-center space-y-2">
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-[3px] border-[#C59D5F] shadow-2xl shadow-black/50 bg-[#042921]">
                <img
                  src="./logo-tenerife-beach-circle.png"
                  alt={STORE_CONFIG.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pt-1">
                <h1
                  className={`font-script text-4xl leading-none ${
                    !isDark ? 'text-[#042921]' : 'text-[#E5C378]'
                  }`}
                >
                  Tenerife Beach
                </h1>
                <p
                  className={`font-display text-[10px] uppercase tracking-[0.25em] font-bold mt-1 ${
                    !isDark ? 'text-[#9E7B35]' : 'text-[#C59D5F]'
                  }`}
                >
                  {STORE_CONFIG.tagline}
                </p>
              </div>

              {/* Selo de Autenticidade */}
              <div
                className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shadow-sm font-display ${
                  !isDark
                    ? 'bg-[#042921] text-[#E5C378] border border-[#C59D5F]/60'
                    : 'bg-[#0B3E2F] text-[#E5C378] border border-[#C59D5F]/50'
                }`}
              >
                <ShieldCheck size={13} className="text-[#C59D5F] shrink-0" />
                <span>Moda Praia Brasileña Artesanal</span>
              </div>

              {/* 3 Botões Táteis de Ação Imediata */}
              <div className="flex items-center justify-center gap-3.5 pt-2">
                <a
                  href={STORE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Instagram @tenerife_beach"
                  aria-label="Instagram Tenerife Beach"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 border-2 hover:scale-105 active:scale-95 ${
                    !isDark
                      ? 'bg-white border-[#C59D5F]/40 text-[#062B21] hover:border-[#C59D5F] hover:text-[#C59D5F] shadow-md'
                      : 'bg-[#0B3E2F] border-[#C59D5F]/40 text-[#E5C378] hover:border-[#C59D5F] shadow-lg'
                  }`}
                >
                  <Instagram size={21} />
                </a>

                <a
                  href={getWhatsAppUrl(
                    '¡Hola Tenerife Beach! Vi su perfil de Instagram y me gustaría ver modelos disponibles.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Atención en WhatsApp Oficial"
                  aria-label="Atención en WhatsApp Oficial"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white hover:scale-105 active:scale-95 relative ${
                    !isDark ? 'bg-white shadow-[0_6px_20px_rgba(37,211,102,0.25)]' : 'bg-[#0B3E2F] shadow-lg'
                  }`}
                >
                  <MessageCircle size={22} />
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#C59D5F] border-2 border-white animate-pulse" />
                </a>

                <a
                  href="https://maps.google.com/?q=Santa+Cruz+de+Tenerife,+Islas+Canarias"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Ubicación: Santa Cruz de Tenerife, Canarias"
                  aria-label="Ubicación Tenerife"
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 border-2 hover:scale-105 active:scale-95 ${
                    !isDark
                      ? 'bg-white border-[#C59D5F]/40 text-[#062B21] hover:border-[#C59D5F] hover:text-[#C59D5F] shadow-md'
                      : 'bg-[#0B3E2F] border-[#C59D5F]/40 text-[#E5C378] hover:border-[#C59D5F] shadow-lg'
                  }`}
                >
                  <MapPin size={21} />
                </a>
              </div>
            </div>

            {/* Cards de Links de Alta Conversão */}
            <div className="w-full space-y-2.5 pt-2">
              {primaryLinks.map((link) => {
                const Icon = link.icon;
                const isClickableModal = Boolean(link.onClick);
                const Component = isClickableModal ? 'button' : 'a';
                const componentProps = isClickableModal
                  ? { type: 'button', onClick: link.onClick }
                  : {
                      href: link.href,
                      target: link.isExternal ? '_blank' : '_self',
                      rel: 'noopener noreferrer',
                    };

                return (
                  <Component
                    key={link.id}
                    {...componentProps}
                    className={`w-full p-3.5 rounded-2xl flex items-center justify-between transition-all duration-300 group cursor-pointer text-left ${
                      !isDark
                        ? 'bg-white hover:bg-[#FDFBF7] border border-[#C59D5F]/30 hover:border-[#C59D5F] shadow-sm hover:shadow-md hover:scale-[1.01]'
                        : 'bg-[#0B3E2F]/90 hover:bg-[#125541] border border-[#C59D5F]/30 hover:border-[#C59D5F] shadow-md hover:scale-[1.01]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105 ${
                          link.badgeColor === 'gold'
                            ? 'bg-gradient-to-tr from-[#C59D5F] to-[#DFC082] text-[#042921]'
                            : 'bg-[#042921] text-[#E5C378] border border-[#C59D5F]/40'
                        }`}
                      >
                        <Icon size={19} />
                      </div>
                      <div className="min-w-0">
                        <h2
                          className={`font-display text-xs sm:text-sm font-bold leading-snug truncate ${
                            !isDark ? 'text-[#062B21]' : 'text-[#FBF9F5]'
                          }`}
                        >
                          {link.name}
                        </h2>
                        <p
                          className={`text-[11px] font-sans line-clamp-1 mt-0.5 ${
                            !isDark ? 'text-[#062B21]/70' : 'text-slate-300'
                          }`}
                        >
                          {link.actionText}
                        </p>
                      </div>
                    </div>

                    <ChevronRight
                      size={18}
                      className="text-[#C59D5F] shrink-0 group-hover:translate-x-1 transition-transform ml-2"
                    />
                  </Component>
                );
              })}
            </div>
          </div>

          {/* Rodapé Compacto */}
          <footer className="pt-6 text-center space-y-1">
            <p
              className={`text-[11px] font-sans ${
                !isDark ? 'text-[#062B21]/65' : 'text-slate-300'
              }`}
            >
              © {new Date().getFullYear()} {STORE_CONFIG.name} · Tenerife, Islas Canarias
            </p>
          </footer>
        </div>
      </div>

      {/* Modal Interativo de Catálogo */}
      {isCatalogModalOpen && currentProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#031E17]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fadeIn"
          onClick={() => setActiveCatalogType(null)}
        >
          <div
            className="w-full max-w-md bg-[#FBF9F5] text-[#062B21] rounded-3xl overflow-hidden border border-[#C59D5F]/50 shadow-2xl flex flex-col max-h-[92dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header do Modal */}
            <div className="bg-[#042921] text-[#FBF9F5] px-4 py-3 flex items-center justify-between border-b border-[#C59D5F]/30">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles size={15} className="text-[#C59D5F] shrink-0" />
                <span className="font-display text-xs font-bold uppercase tracking-wider text-[#E5C378] truncate">
                  {activeCatalogType === 'edicion-limitada'
                    ? 'Edición Limitada'
                    : 'Colección Tenerife Beach'}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-display text-[#E5C378]/80">
                  {activeSlide + 1} / {currentCatalogProducts.length}
                </span>
                <button
                  onClick={() => setActiveCatalogType(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-[#C59D5F] text-[#E5C378] hover:text-[#042921] transition-colors cursor-pointer"
                  aria-label="Cerrar catálogo"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Viewer de Foto */}
            <div
              className="relative bg-[#F2EDE2] flex items-center justify-center p-3 shrink-0"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <div className="relative w-fit max-w-full rounded-2xl overflow-hidden shadow-md border border-[#C59D5F]/30">
                <img
                  src={currentImage}
                  alt={currentProduct.name}
                  className="block max-h-[45dvh] w-auto max-w-full h-auto"
                />
                {currentProduct.tag && (
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider font-display shadow">
                    {currentProduct.tag}
                  </span>
                )}
                {currentProductImages.length > 1 && (
                  <span className="absolute top-3 right-3 bg-[#042921]/85 text-[#E5C378] text-[10px] font-bold px-2.5 py-1 rounded-full border border-[#C59D5F]/40 font-display">
                    {safeImageIndex + 1} / {currentProductImages.length}
                  </span>
                )}
              </div>

              <button
                onClick={handlePrevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#042921]/80 text-[#E5C378] border border-[#C59D5F]/40 shadow-lg cursor-pointer hover:scale-110 transition-transform"
                aria-label="Anterior"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#042921]/80 text-[#E5C378] border border-[#C59D5F]/40 shadow-lg cursor-pointer hover:scale-110 transition-transform"
                aria-label="Siguiente"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            {/* Info e Ações */}
            <div className="p-4 space-y-3 overflow-y-auto">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C59D5F] font-display">
                    {currentProduct.categoryLabel}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#062B21]">
                    {currentProduct.name}
                  </h3>
                </div>
                <button
                  onClick={() =>
                    setLikes((prev) => ({
                      ...prev,
                      [currentProduct.id]: !prev[currentProduct.id],
                    }))
                  }
                  className="p-2 rounded-full border border-[#C59D5F]/30 text-[#C59D5F] cursor-pointer hover:scale-110 transition-transform"
                  aria-label="Favorito"
                >
                  <Heart size={18} fill={isCurrentLiked ? 'currentColor' : 'none'} />
                </button>
              </div>

              <p className="text-xs text-[#062B21]/80 font-sans leading-relaxed">
                {currentProduct.description}
              </p>

              <div className="flex items-center justify-between pt-1">
                <span className="text-2xl font-bold font-display text-[#C59D5F]">
                  {formatPrice(currentProduct.price)}
                </span>
                {currentProduct.sizes?.[0] && (
                  <span className="text-[10px] font-bold bg-[#042921] text-[#E5C378] px-2.5 py-1 rounded-full border border-[#C59D5F]/40 font-display uppercase tracking-wider">
                    {currentProduct.sizes[0]}
                  </span>
                )}
              </div>

              <a
                href={getWhatsAppUrl(
                  `¡Hola Tenerife Beach! Me interesa la pieza *${currentProduct.name}* (${formatPrice(
                    currentProduct.price
                  )}). ¿Tienen disponibilidad?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C59D5F] via-[#DFC082] to-[#B58C4B] text-[#042921] font-display text-xs font-black uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 hover:brightness-105 active:scale-95 transition-all"
              >
                <MessageCircle size={16} />
                <span>Pedir por WhatsApp</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Modal Guia de Tallas */}
      {isSizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#031E17]/85 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setIsSizeGuideOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#FBF9F5] text-[#062B21] rounded-3xl overflow-hidden border border-[#C59D5F]/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#042921] text-[#FBF9F5] px-5 py-4 flex items-center justify-between border-b border-[#C59D5F]/30">
              <div className="flex items-center gap-2">
                <Ruler size={16} className="text-[#C59D5F]" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#E5C378]">
                  Guía de Tallas Adaptativas
                </h3>
              </div>
              <button
                onClick={() => setIsSizeGuideOpen(false)}
                className="p-1.5 rounded-full bg-white/10 text-[#E5C378] hover:text-white cursor-pointer"
                aria-label="Cerrar guía"
              >
                <X size={16} />
              </button>
            </div>
            <div className="p-5 space-y-3 text-xs font-sans">
              <p className="text-[#062B21]/80 leading-relaxed">
                Nuestras piezas brasileñas utilizan tejidos elásticos prémium de alta adaptabilidad anatómica:
              </p>
              <div className="p-3.5 rounded-2xl bg-white border border-[#C59D5F]/25 space-y-1">
                <span className="font-display font-bold text-[#042921] uppercase tracking-wider block">
                  Viste de 42 a 48
                </span>
                <p className="text-[#062B21]/75">
                  Tejido adaptable que moldea cómodamente tallas medianas y grandes con sujeción perfecta.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#C59D5F]/25 space-y-1">
                <span className="font-display font-bold text-[#042921] uppercase tracking-wider block">
                  Viste del 38 al 40
                </span>
                <p className="text-[#062B21]/75">
                  Corte anatómico brasileño ajustado para tallas europeas 38–40.
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#C59D5F]/25 space-y-1">
                <span className="font-display font-bold text-[#042921] uppercase tracking-wider block">
                  Talla Única
                </span>
                <p className="text-[#062B21]/75">
                  Pareos, kimonos y batas con amarre regulable adaptable a cualquier silueta.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
