import React, { useState, useEffect } from 'react';
import { X, ShoppingBag, MessageCircle, Sparkles, Check, ShieldCheck, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice, STORE_CONFIG } from '../../data/storeData';

export default function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(product?.image || '');
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Única'
  );
  const [quantity, setQuantity] = useState(1);
  const [isAddedFeedback, setIsAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image || (product.images && product.images[0]) || '');
      setSelectedSize(product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'Única');
    }
  }, [product]);

  if (!product) return null;

  const images = product.images && product.images.length > 0 ? product.images : [product.image];
  const currentImageIndex = Math.max(0, images.indexOf(selectedImage));

  const handlePrevImage = (e) => {
    e.stopPropagation();
    const prevIdx = (currentImageIndex - 1 + images.length) % images.length;
    setSelectedImage(images[prevIdx]);
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    const nextIdx = (currentImageIndex + 1) % images.length;
    setSelectedImage(images[nextIdx]);
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    setIsAddedFeedback(true);
    setTimeout(() => {
      setIsAddedFeedback(false);
      onClose();
    }, 600);
  };

  const handleWhatsAppAsk = () => {
    const text = encodeURIComponent(
      `¡Hola ${STORE_CONFIG.name}! ☀️ Me interesa mucho el modelo *${product.name}* (${formatPrice(
        product.price
      )}). ¿Tienen disponibilidad en talla *${selectedSize}*?`
    );
    window.open(`https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${text}`, '_blank');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#031E17]/90 backdrop-blur-sm overflow-hidden animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#FBF9F5] rounded-3xl shadow-2xl border border-[#C59D5F]/40 overflow-hidden max-h-[calc(100dvh-16px)] md:h-auto md:max-h-[92vh] flex flex-col md:flex-row">
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 md:top-4 md:right-4 z-30 p-2 md:p-2.5 rounded-full bg-[#042921]/85 hover:bg-[#C59D5F] text-[#E5C378] hover:text-[#042921] transition-all shadow-md cursor-pointer border border-[#C59D5F]/40"
          aria-label="Cerrar modal"
        >
          <X size={18} className="md:w-5 md:h-5" />
        </button>

        {/* Galeria de Fotos Sequencial */}
        <div className="w-full md:w-1/2 bg-[#F2EDE2]/60 p-2 sm:p-3 md:p-6 shrink-0 flex flex-col items-center justify-center md:justify-between min-h-0">
          {/* Imagem Principal: Moldada exatamente às bordas da foto sem fundo branco */}
          <div className="relative w-fit max-w-full mx-auto rounded-2xl overflow-hidden shadow-md border border-[#C59D5F]/30 group/viewer">
            <img
              src={selectedImage || product.image}
              alt={`${product.name} - Vista ${currentImageIndex + 1} | Moda playa artesanal en Tenerife Beach, Canarias`}
              title={`${product.name} - Vista ${currentImageIndex + 1}`}
              className="block max-h-[min(48dvh,calc(100dvh-330px))] min-h-[190px] md:max-h-[68vh] w-auto max-w-full h-auto transition-all duration-300"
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
            {product.tag && (
              <span className="absolute top-3 left-3 bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm font-display z-10">
                {product.tag}
              </span>
            )}

            {/* Contador de Fotos */}
            {images.length > 1 && (
              <span className="absolute top-3 right-3 bg-[#042921]/80 border border-[#C59D5F]/40 text-[#E5C378] text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-sm shadow-sm font-display z-10">
                {currentImageIndex + 1} / {images.length}
              </span>
            )}

            {/* Botões de Navegação Anterior / Próxima */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#042921]/70 hover:bg-[#042921] text-[#E5C378] border border-[#C59D5F]/40 backdrop-blur-sm transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-lg z-10 opacity-80 group-hover/viewer:opacity-100"
                  aria-label="Foto anterior"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-full bg-[#042921]/70 hover:bg-[#042921] text-[#E5C378] border border-[#C59D5F]/40 backdrop-blur-sm transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-lg z-10 opacity-80 group-hover/viewer:opacity-100"
                  aria-label="Siguiente foto"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Miniaturas Sequenciais (Oculto no mobile, visível no desktop) */}
          {images.length > 1 && (
            <div className="hidden md:flex items-center gap-2.5 mt-4 overflow-x-auto pb-1 scrollbar-none">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer group ${
                    (selectedImage || product.image) === img
                      ? 'border-[#C59D5F] scale-105 shadow-md ring-2 ring-[#C59D5F]/30'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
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
                  <span className="absolute bottom-1 right-1 bg-[#042921]/80 text-[#E5C378] text-[9px] font-bold px-1.5 py-0.2 rounded font-display">
                    {idx === 0 ? 'I' : idx === 1 ? 'II' : idx === 2 ? 'III' : idx === 3 ? 'IV' : 'V'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Detalhes do Produto */}
        <div className="w-full md:w-1/2 p-3.5 pt-2.5 sm:p-4 md:p-8 flex-1 flex flex-col justify-between min-h-0 overflow-y-auto">
          <div className="space-y-2 md:space-y-4">
            <div className="flex items-center justify-between gap-2 text-[11px] md:text-xs font-bold text-[#C59D5F] uppercase tracking-widest font-display">
              <div className="flex items-center gap-2">
                <Sparkles size={13} />
                <span>{product.categoryLabel || 'Moda Praia'}</span>
              </div>
              {product.sizes && product.sizes.length === 1 && (
                <span className="text-[10px] md:text-[11px] font-bold bg-[#042921] text-[#E5C378] px-2.5 py-1 rounded-full border border-[#C59D5F]/40 tracking-wider whitespace-nowrap">
                  {selectedSize === 'Única' ? 'Talla Única' : selectedSize}
                </span>
              )}
            </div>

            <h2 className="font-display text-lg sm:text-xl md:text-3xl font-bold text-[#062B21] leading-tight">
              {product.name}
            </h2>

            {/* Descrição (antes do preço) */}
            <p className="text-xs sm:text-sm text-[#062B21]/80 leading-relaxed font-sans line-clamp-3 md:line-clamp-none">
              {product.description}
            </p>

            {/* Preço e Quantidade na mesma linha */}
            <div className="pt-1 flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl md:text-3xl font-bold text-[#C59D5F] font-display">
                  {formatPrice(product.price)}
                </span>
                <span className="hidden sm:inline text-[11px] md:text-xs text-[#062B21]/70 font-sans">IVA incluido</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] md:text-xs font-bold uppercase tracking-wider text-[#062B21] font-display">
                  Cantidad:
                </span>
                <div className="flex items-center border border-[#C59D5F]/40 rounded-full bg-white px-1.5 py-0.5 shadow-sm">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-6 h-6 md:w-7 md:h-7 flex items-center justify-center text-[#062B21] hover:text-[#C59D5F] font-bold text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-6 md:w-8 text-center text-xs font-bold text-[#062B21]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-6 h-6 md:w-7 md:h-7 flex items-center justify-center text-[#062B21] hover:text-[#C59D5F] font-bold text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Seletor de Tamanhos (exibido apenas quando houver múltiplas opções) */}
            {product.sizes && product.sizes.length > 1 && (
              <div className="pt-1.5 md:pt-2 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#062B21] flex items-center justify-between font-display">
                  <span>Selecciona tu Talla:</span>
                  <span className="text-xs font-semibold text-[#C59D5F] font-sans">
                    {selectedSize}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedSize === size
                          ? 'bg-[#042921] text-[#E5C378] border border-[#C59D5F] shadow-md scale-105'
                          : 'bg-white border border-[#C59D5F]/30 text-[#062B21] hover:border-[#C59D5F]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Botões de Ação (Fixos na base do modal no mobile: tamanhos iguais lado a lado) */}
          <div className="sticky bottom-0 md:static bg-[#FBF9F5]/95 backdrop-blur-sm md:bg-transparent pt-2.5 pb-1 md:pt-6 md:pb-0 border-t border-[#C59D5F]/20 mt-3 md:mt-6 z-10">
            <div className="grid grid-cols-2 md:flex md:flex-col gap-2.5 md:gap-3">
              <button
                onClick={handleAddToCart}
                aria-label={`Agregar al carrito ${formatPrice(product.price * quantity)}`}
                className={`w-full py-3 md:py-4 rounded-full font-black text-sm md:text-xs uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer font-display ${
                  isAddedFeedback
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gradient-to-r from-[#C59D5F] via-[#DFC082] to-[#B58C4B] hover:brightness-110 text-[#042921] shadow-[#C59D5F]/30 hover:scale-[1.01] active:scale-95'
                }`}
              >
                {isAddedFeedback ? (
                  <>
                    <Check size={18} />
                    <span className="hidden md:inline">¡Añadido al Carrito!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    <span className="md:hidden">{formatPrice(product.price * quantity)}</span>
                    <span className="hidden md:inline">Agregar al Carrito · {formatPrice(product.price * quantity)}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleWhatsAppAsk}
                aria-label="Consultar dudas de esta prenda por WhatsApp"
                className="group w-full py-3 md:py-3 rounded-full bg-white hover:bg-[#0B3E2F] active:bg-[#0B3E2F] focus-visible:bg-[#0B3E2F] border border-[#C59D5F]/40 hover:border-[#C59D5F] active:border-[#C59D5F] text-[#062B21] hover:text-[#E5C378] active:text-[#E5C378] font-semibold text-xs flex items-center justify-center gap-0 group-hover:gap-1.5 hover:gap-1.5 active:gap-1.5 md:gap-2 transition-all duration-300 cursor-pointer shadow-sm md:shadow-none"
              >
                <MessageCircle size={20} className="text-[#25D366] group-hover:text-[#E5C378] group-active:text-[#E5C378] transition-colors shrink-0 md:w-4 md:h-4" />
                <span className="md:hidden inline-flex items-center gap-1 max-w-0 opacity-0 group-hover:max-w-[160px] group-hover:opacity-100 group-active:max-w-[160px] group-active:opacity-100 group-focus-visible:max-w-[160px] group-focus-visible:opacity-100 overflow-hidden whitespace-nowrap transition-all duration-300 font-display text-[11px] font-bold uppercase tracking-wider text-[#E5C378]">
                  WhatsApp · Consultar
                </span>
                <span className="hidden md:inline">Consultar dudas de esta prenda por WhatsApp</span>
              </button>
            </div>

            {/* Selos de Segurança */}
            <div className="hidden sm:flex items-center justify-center gap-4 text-[11px] text-[#062B21]/70 pt-1 md:pt-2 font-sans">
              <span className="flex items-center gap-1">
                <ShieldCheck size={13} className="text-emerald-600" /> Compra Segura
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Heart size={13} className="text-[#C59D5F]" /> Moda Praia Hecha a Mano
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
