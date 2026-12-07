import React, { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Eye, Sparkles, Check, SlidersHorizontal, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { CATEGORIES, PRODUCTS, formatPrice } from '../../data/storeData';
import ProductModal from './ProductModal';

const SHOWCASE_FILTERS = [
  { id: 'edicion-limitada', name: 'Colección exclusiva · Edición limitada' },
  { id: 'todos', name: 'Colección' },
  { id: 'conjuntos', name: 'Conjuntos' },
  { id: 'bikinis', name: 'Bikinis' },
  { id: 'banadores', name: 'Bañadores' },
  { id: 'festival', name: 'Festival' },
];

const EXTRA_FILTER_LABELS = {
  banadores: 'Bañadores',
  curvy: 'Colección Curvy',
  bolsos: 'Colección Bolsos Artesanales',
  'trajes-casuales': 'Trajes Casuales',
};

const filterProductByCategory = (product, activeCategory) => {
  if (!activeCategory || activeCategory === 'todos' || activeCategory === 'coleccion') return true;
  if (activeCategory === 'banadores') {
    const name = product.name.toLowerCase();
    return product.categoryLabel === 'Bañadores' || name.includes('bañador') || name.includes('maiô');
  }
  if (activeCategory === 'curvy') {
    return (
      product.tag === 'Curvy Fit' ||
      (product.sizes && product.sizes.some((s) => s.includes('42 a 48') || s.includes('38 al 44')))
    );
  }
  if (activeCategory === 'bolsos') {
    return product.category === 'bolsos' || product.name.toLowerCase().includes('bols');
  }
  if (activeCategory === 'trajes-casuales') {
    return product.category === 'vestidos' || product.category === 'conjuntos';
  }
  return product.category === activeCategory;
};

export default function ProductShowcase({ activeCategory, onSelectCategory }) {
  const { addToCart } = useCart();
  const [selectedProductForModal, setSelectedProductForModal] = useState(null);
  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [selectedSizesByProduct, setSelectedSizesByProduct] = useState({});
  const [addedAnimationId, setAddedAnimationId] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const scrollRef = useRef(null);

  // Trava o scroll da página enquanto o modal de filtros estiver aberto
  useEffect(() => {
    if (isFilterModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterModalOpen]);

  const isFestivalActive = activeCategory === 'festival';
  const isEdicionLimitadaActive = activeCategory === 'edicion-limitada';
  const isColeccionActive = !isFestivalActive && !isEdicionLimitadaActive;

  // Nome do filtro ativo atual
  const currentFilterLabel = isFestivalActive
    ? 'Festival'
    : isEdicionLimitadaActive
      ? 'Colección exclusiva · Edición limitada'
      : EXTRA_FILTER_LABELS[activeCategory] ||
      CATEGORIES.find((c) => c.id === activeCategory && c.id !== 'todos')?.name ||
      'Colección';

  // Filtragem dos produtos
  const filteredProducts = PRODUCTS.filter((p) => filterProductByCategory(p, activeCategory));

  // Atualiza o slide ativo conforme o usuário desliza com o dedo
  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollPosition = container.scrollLeft;
      const cardWidth = container.firstElementChild ? container.firstElementChild.offsetWidth + 24 : 340;
      const index = Math.round(scrollPosition / cardWidth);
      setActiveSlide(Math.min(filteredProducts.length - 1, Math.max(0, index)));
    }
  };

  const scrollToSlide = (idx) => {
    if (scrollRef.current) {
      const cards = scrollRef.current.children;
      if (cards[idx]) {
        cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  };

  // Reseta a posição do slide ao alternar a categoria
  useEffect(() => {
    setActiveSlide(0);
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [activeCategory]);

  // Auto-play no carrossel mobile a cada 20 segundos (independente do filtro)
  useEffect(() => {
    if (filteredProducts.length <= 1) return undefined;
    const interval = setInterval(() => {
      if (typeof window === 'undefined' || window.innerWidth >= 640 || !scrollRef.current) return;
      setActiveSlide((prev) => {
        const nextIdx = (prev + 1) % filteredProducts.length;
        const container = scrollRef.current;
        const card = container.children[nextIdx];
        if (card) {
          const targetLeft = card.offsetLeft - (container.clientWidth - card.offsetWidth) / 2;
          container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
        return nextIdx;
      });
    }, 20000);

    return () => clearInterval(interval);
  }, [filteredProducts.length, activeCategory]);

  const handleSizeSelect = (productId, size, e) => {
    e.stopPropagation();
    setSelectedSizesByProduct((prev) => ({
      ...prev,
      [productId]: size,
    }));
  };

  const handleQuickAdd = (product, e) => {
    e.stopPropagation();
    const size =
      selectedSizesByProduct[product.id] ||
      (product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Única');

    addToCart(product, size, 1);
    setAddedAnimationId(product.id);
    setTimeout(() => {
      setAddedAnimationId(null);
    }, 800);
  };

  return (
    <section id="coleccion" className="py-12 sm:py-24 bg-[#FBF9F5] relative scroll-mt-2 lg:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Abas de Filtros no Desktop (Colección & Festival) */}
        <div className="reveal-slidedown delay-150 hidden md:flex items-center justify-center gap-3 flex-wrap mb-10 sm:mb-14">
          {SHOWCASE_FILTERS.map((filter) => {
            const isActive =
              filter.id === 'todos'
                ? !activeCategory || activeCategory === 'todos' || activeCategory === 'coleccion'
                : activeCategory === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => onSelectCategory(filter.id)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer font-display ${isActive
                    ? 'bg-gradient-to-r from-[#C59D5F] via-[#DFC082] to-[#B58C4B] text-[#042921] shadow-md shadow-[#C59D5F]/30 scale-105'
                    : 'bg-white text-[#062B21] border border-[#C59D5F]/30 hover:border-[#C59D5F] hover:text-[#C59D5F]'
                  }`}
              >
                {filter.name}
              </button>
            );
          })}
        </div>

        {/* Botão de Filtro no Mobile (< md) */}
        <div className="reveal-slidedown delay-100 md:hidden flex justify-center mb-4">
          <button
            onClick={() => setIsFilterModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] font-display text-xs font-bold uppercase tracking-wider shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            aria-label="Abrir filtros de categorías"
          >
            <SlidersHorizontal size={14} className="stroke-[2.5]" />
            <span>Filtros</span>
            {activeCategory && activeCategory !== 'todos' && (
              <span className="w-2 h-2 rounded-full bg-[#042921] animate-pulse"></span>
            )}
          </button>
        </div>

        {/* Contador de Peças (Oculto no mobile, visível a partir de md:) */}
        <div className="hidden md:flex items-center justify-between border-b border-[#C59D5F]/20 pb-4 mb-8 text-xs text-[#062B21]">
          <span className="font-semibold font-sans">
            Mostrando {filteredProducts.length} {filteredProducts.length === 1 ? 'modelo' : 'modelos'}
          </span>
          <span className="text-[#C59D5F] font-bold font-display uppercase tracking-wider flex items-center gap-1 text-[11px]">
            <Sparkles size={13} /> Stock exclusivo por ser confección artesanal
          </span>
        </div>

        {/* Slider Deslizável no Mobile / Grid no Desktop ou Estado Vazio para Festival */}
        {filteredProducts.length === 0 ? (
          <div className="max-w-xl mx-auto my-6 p-8 sm:p-12 rounded-3xl bg-white border border-[#C59D5F]/30 shadow-sm text-center space-y-5 animate-fadeIn">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#042921] text-[#E5C378] flex items-center justify-center border border-[#C59D5F]/50 shadow-md">
              <Sparkles size={24} />
            </div>
            <div className="space-y-2">
              <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#C59D5F] font-display block">
                Edición Limitada · Tenerife Beach
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#062B21]">
                Próximamente · Nuevas Piezas
              </h3>
              <p className="text-sm text-[#062B21]/75 leading-relaxed font-sans max-w-md mx-auto">
                Estamos confeccionando nuevas piezas exclusivas artesanales para esta categoría. ¡Muy pronto disponibles!
              </p>
            </div>
            <button
              onClick={() => onSelectCategory('todos')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#C59D5F] via-[#DFC082] to-[#B58C4B] text-[#042921] font-display text-xs font-black uppercase tracking-wider shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <span>Ver Colección Completa</span>
            </button>
          </div>
        ) : (
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 overflow-x-auto sm:overflow-visible snap-x snap-mandatory sm:snap-none scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0 py-2 scroll-smooth"
          >
            {filteredProducts.map((product, idx) => {
              const isHovered = hoveredCardId === product.id;
              const hasMultipleImages = product.images && product.images.length > 1;
              const displayImage =
                isHovered && hasMultipleImages ? product.images[1] : product.image;

              const selectedSize =
                selectedSizesByProduct[product.id] ||
                (product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Única');

              const isJustAdded = addedAnimationId === product.id;

              return (
                <div
                  key={product.id}
                  tabIndex={0}
                  onFocus={(e) => {
                    if (window.innerWidth < 640) {
                      e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
                    }
                  }}
                  onMouseEnter={() => setHoveredCardId(product.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  onClick={() => setSelectedProductForModal(product)}
                  style={{ transitionDelay: `${(idx % 6) * 70}ms` }}
                  className="reveal-card w-[82vw] max-w-[315px] sm:w-auto shrink-0 snap-center sm:snap-none group flex flex-col bg-white rounded-3xl border border-[#C59D5F]/20 hover:border-[#C59D5F] focus:outline-none focus-within:border-[#C59D5F] focus-within:ring-2 focus-within:ring-[#C59D5F]/35 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-[#C59D5F]/20 transition-all duration-300 cursor-pointer select-none"
                >
                  {/* Imagem do Produto: Preenche 100% até as bordas do card sem fundo branco */}
                  <div className="relative h-[45vh] min-h-[280px] max-h-[360px] sm:h-auto sm:aspect-[3/4] bg-[#062B21]/5 overflow-hidden">
                    <img
                      src={displayImage}
                      alt={`${product.name} - Bikini y moda playa de lujo en Tenerife, Islas Canarias`}
                      title={`${product.name} | Tenerife Beach`}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      style={{ objectPosition: product.imagePosition || 'center top' }}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        if (!e.currentTarget.dataset.retried) {
                          e.currentTarget.dataset.retried = 'true';
                          const current = e.currentTarget.src;
                          if (current.includes('trenza-negra')) {
                            e.currentTarget.src = './products/conjunto-trenza-negra-1.png';
                          } else if (current.includes('conjunto-falda-trenza-negra-1')) {
                            e.currentTarget.src = './products/falda-trenza-negra-1.png';
                          } else if (current.includes('conjunto-falda-trenza-negra-2')) {
                            e.currentTarget.src = './products/falda-trenza-negra-2.png';
                          }
                        }
                      }}
                    />

                    {/* Badge de Tag em Ouro Nobre */}
                    {product.tag && (
                      <span className="absolute top-3.5 left-3.5 bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] text-[11px] font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow-md z-10 font-display">
                        {product.tag}
                      </span>
                    )}

                    {/* Badge de Vistas/Fotos Sequenciais */}
                    {hasMultipleImages && (
                      <span className="absolute top-3.5 right-3.5 bg-[#042921]/85 border border-[#C59D5F]/40 text-[#E5C378] text-[11px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm z-10 shadow-sm flex items-center gap-1 font-display">
                        <span>{product.images.length} fotos</span>
                      </span>
                    )}

                    {/* Botão de Vista Rápida no Hover */}
                    <div className="absolute inset-x-0 bottom-4 px-6 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProductForModal(product);
                        }}
                        className="w-full py-3 rounded-full bg-[#042921]/90 hover:bg-[#042921] text-[#E5C378] border border-[#C59D5F]/40 text-xs font-bold uppercase tracking-wider backdrop-blur-sm shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95 font-display"
                      >
                        <Eye size={16} />
                        <span>Vista Rápida</span>
                      </button>
                    </div>
                  </div>

                  {/* Conteúdo e Detalhes do Produto */}
                  <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between space-y-2.5 sm:space-y-4">
                    <div>
                      <span className="text-[10px] sm:text-[11px] uppercase font-bold tracking-widest text-[#C59D5F] font-display">
                        {product.categoryLabel}
                      </span>
                      <h3 className="font-display text-base sm:text-xl font-bold text-[#062B21] group-hover:text-[#C59D5F] transition-colors line-clamp-1 mt-0.5 sm:mt-1">
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#062B21]/70 line-clamp-1 sm:line-clamp-2 mt-1 sm:mt-1.5 leading-relaxed font-sans">
                        {product.description}
                      </p>
                    </div>

                    {/* Preço e Seletor de Tamanhos */}
                    <div className="pt-2.5 sm:pt-3 border-t border-[#C59D5F]/20 space-y-2.5 sm:space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-lg sm:text-2xl font-bold font-display text-[#C59D5F] shrink-0">
                          {formatPrice(product.price)}
                        </span>

                        {/* Seletor de Tamanhos em Pílulas */}
                        {product.sizes && product.sizes.length > 0 && (
                          <div className="flex items-center gap-1.5">
                            {product.sizes.map((sz) => (
                              <button
                                key={sz}
                                onClick={(e) => handleSizeSelect(product.id, sz, e)}
                                className={`min-w-7 h-7 sm:min-w-8 sm:h-8 px-2.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center whitespace-nowrap ${selectedSize === sz
                                    ? 'bg-[#062B21] text-[#E5C378] border border-[#C59D5F] shadow-sm'
                                    : 'bg-[#FBF9F5] text-[#062B21] border border-[#C59D5F]/30 hover:border-[#C59D5F]'
                                  }`}
                                title={sz}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Botão Adicionar ao Carrinho */}
                      <button
                        onClick={(e) => handleQuickAdd(product, e)}
                        className={`w-full py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-md cursor-pointer ${isJustAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#0B3E2F] hover:bg-gradient-to-r hover:from-[#C59D5F] hover:to-[#DFC082] text-[#E5C378] hover:text-[#042921] border border-[#C59D5F]/40 active:scale-95'
                          }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check size={16} />
                            <span>¡Agregado!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag size={16} />
                            <span className="font-display uppercase tracking-wider text-xs">Agregar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Indicadores de Pontos no Mobile (Sem números - Janela Dinâmica Deslizante) */}
        {filteredProducts.length > 1 && (
          <div className="flex sm:hidden justify-center items-center gap-1.5 pt-5 overflow-hidden max-w-full px-4">
            {(() => {
              const total = filteredProducts.length;
              const maxVisible = 9;
              let start = 0;
              let end = total;

              if (total > maxVisible) {
                const half = Math.floor(maxVisible / 2);
                if (activeSlide <= half) {
                  start = 0;
                  end = maxVisible;
                } else if (activeSlide >= total - half) {
                  start = total - maxVisible;
                  end = total;
                } else {
                  start = activeSlide - half;
                  end = activeSlide + half + 1;
                }
              }

              return Array.from({ length: end - start }, (_, i) => {
                const idx = start + i;
                const isActive = activeSlide === idx;
                const dist = Math.abs(activeSlide - idx);
                const isEdge = total > maxVisible && (i === 0 || i === end - start - 1);

                return (
                  <button
                    key={idx}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Ir al producto ${idx + 1}`}
                    className={`transition-all duration-300 rounded-full cursor-pointer ${isActive
                        ? 'w-6 h-2 bg-[#C59D5F]'
                        : isEdge
                          ? 'w-1.5 h-1.5 bg-[#C59D5F]/25'
                          : dist === 1
                            ? 'w-2 h-2 bg-[#C59D5F]/50'
                            : 'w-2 h-2 bg-[#C59D5F]/35 hover:bg-[#C59D5F]/60'
                      }`}
                  />
                );
              });
            })()}
          </div>
        )}
      </div>

      {/* Modal de Detalhes / Quick View */}
      {selectedProductForModal && (
        <ProductModal
          product={selectedProductForModal}
          onClose={() => setSelectedProductForModal(null)}
        />
      )}

      {/* Modal de Filtros no Mobile (Slide-up Bottom Sheet) */}
      {isFilterModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#031E17]/80 backdrop-blur-sm flex flex-col justify-end sm:justify-center items-center p-0 sm:p-4 animate-fadeIn"
          onClick={() => setIsFilterModalOpen(false)}
        >
          <div
            className="bg-[#FBF9F5] w-full max-w-lg rounded-t-3xl sm:rounded-3xl border-t-2 sm:border border-[#C59D5F] shadow-2xl overflow-hidden animate-slideUp flex flex-col max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
            style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
          >
            {/* Header do Modal com Verde Esmeralda & Ouro */}
            <div className="bg-[#042921] text-[#FBF9F5] px-5 py-4 flex items-center justify-between border-b border-[#C59D5F]/30">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#C59D5F]/20 flex items-center justify-center text-[#E5C378]">
                  <SlidersHorizontal size={16} />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#E5C378]">
                    Filtrar por Categoría
                  </h3>
                  <p className="text-[10px] text-slate-300 font-sans">
                    Tenerife Beach · Colección Artesanal
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#E5C378] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Cerrar modal de filtros"
              >
                <X size={18} />
              </button>
            </div>

            {/* Lista de Categorias */}
            <div className="p-5 space-y-2.5 overflow-y-auto">
              <p className="text-xs text-[#062B21]/70 font-sans mb-3">
                Selecciona la categoría que deseas ver en la vitrina:
              </p>

              {SHOWCASE_FILTERS.map((cat) => {
                const isSelected =
                  cat.id === 'festival'
                    ? isFestivalActive
                    : cat.id === 'edicion-limitada'
                      ? isEdicionLimitadaActive
                      : isColeccionActive;
                const count =
                  cat.id === 'festival'
                    ? PRODUCTS.filter((p) => p.category === 'festival').length
                    : cat.id === 'edicion-limitada'
                      ? PRODUCTS.filter((p) => p.category === 'edicion-limitada').length
                      : PRODUCTS.length;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      onSelectCategory(cat.id);
                      setIsFilterModalOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-left transition-all border cursor-pointer active:scale-[0.98] ${isSelected
                        ? 'bg-gradient-to-r from-[#0B3E2F] to-[#042921] text-[#FBF9F5] border-[#C59D5F] shadow-md shadow-[#042921]/20'
                        : 'bg-white hover:bg-[#F2EDE2]/70 text-[#062B21] border-[#C59D5F]/20'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center border transition-all ${isSelected
                            ? 'bg-[#C59D5F] border-[#DFC082] text-[#042921]'
                            : 'border-slate-300 bg-white'
                          }`}
                      >
                        {isSelected && <Check size={12} className="stroke-[3]" />}
                      </div>
                      <span className="font-display text-xs font-bold uppercase tracking-wider">
                        {cat.name}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-sans px-2.5 py-0.5 rounded-full ${isSelected
                          ? 'bg-[#C59D5F]/25 text-[#E5C378] font-bold'
                          : 'bg-slate-100 text-slate-500 font-medium'
                        }`}
                    >
                      {count === 0 ? 'Próximamente' : `${count} ${count === 1 ? 'modelo' : 'modelos'}`}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Barra Inferior de Ações */}
            <div className="p-4 bg-white border-t border-[#C59D5F]/20 flex items-center gap-3">
              <button
                onClick={() => {
                  onSelectCategory('todos');
                  setIsFilterModalOpen(false);
                }}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-slate-600 hover:text-[#042921] hover:border-[#C59D5F] font-display text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer text-center"
              >
                Limpiar Filtro
              </button>
              <button
                onClick={() => setIsFilterModalOpen(false)}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] font-display text-xs font-black uppercase tracking-wider shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer text-center"
              >
                Ver ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
