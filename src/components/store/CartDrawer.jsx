import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, MessageCircle, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPrice, STORE_CONFIG } from '../../data/storeData';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItems,
    getWhatsAppCheckoutUrl,
  } = useCart();

  const [notes, setNotes] = useState('');

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    const url = getWhatsAppCheckoutUrl(notes);
    window.open(url, '_blank');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-hidden animate-fadeIn"
    >
      {/* Backdrop com desfoque */}
      <div
        className="fixed inset-0 bg-[#031E17]/70 backdrop-blur-sm transition-opacity duration-300"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FBF9F5] shadow-2xl flex flex-col border-l border-[#C59D5F]/30">
          {/* Header do Carrinho em Verde Esmeralda Noturno e Ouro */}
          <div className="p-6 border-b border-[#C59D5F]/20 flex items-center justify-between bg-[#0B3E2F] text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 text-[#E5C378] flex items-center justify-center border border-[#C59D5F]/40 shadow-inner">
                <ShoppingBag size={20} />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-[#E5C378] tracking-wider uppercase">
                  Tu Carrito
                </h2>
                <span className="text-xs text-slate-300 font-sans">
                  {totalItems} {totalItems === 1 ? 'prenda artesanal' : 'prendas artesanales'}
                </span>
              </div>
            </div>

            <button
              onClick={closeCart}
              className="p-2 rounded-full hover:bg-white/10 text-[#E5C378] hover:text-white transition-colors cursor-pointer"
              aria-label="Cerrar carrito"
            >
              <X size={20} />
            </button>
          </div>

          {/* Lista de Itens do Carrinho */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-20 h-20 rounded-full bg-[#F2EDE2] flex items-center justify-center text-[#C59D5F]">
                  <ShoppingBag size={36} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-[#062B21]">
                    Tu carrito está vacío
                  </h3>
                  <p className="text-xs text-[#062B21]/75 max-w-xs leading-relaxed font-sans">
                    Descubre nuestras piezas de moda playa brasileña artesanal y agrega tus bikinis o vestidos favoritos.
                  </p>
                </div>
                <button
                  onClick={() => {
                    closeCart();
                    const el = document.getElementById('coleccion');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] text-xs font-black uppercase tracking-wider shadow-md transition-all cursor-pointer font-display"
                >
                  Explorar Colección
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#C59D5F]/20 shadow-sm"
                >
                  {/* Foto Miniatura */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-24 rounded-xl object-cover object-top bg-[#F2EDE2]"
                  />

                  {/* Informações e Controles */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm font-bold text-[#062B21] line-clamp-1">
                          {item.name}
                        </h4>
                        <span className="inline-block mt-0.5 px-2 py-0.5 rounded-md bg-[#FBF9F5] border border-[#C59D5F]/30 text-[10px] font-bold text-[#062B21]">
                          Talla: {item.size}
                        </span>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartKey)}
                        className="text-slate-400 hover:text-red-500 p-1 transition-colors"
                        title="Eliminar producto"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Ajuste de Quantidade */}
                      <div className="flex items-center border border-[#C59D5F]/40 rounded-full bg-[#FBF9F5] px-2 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                          className="w-5 h-5 flex items-center justify-center text-[#062B21] hover:text-[#C59D5F] font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#062B21]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                          className="w-5 h-5 flex items-center justify-center text-[#062B21] hover:text-[#C59D5F] font-bold text-xs"
                        >
                          +
                        </button>
                      </div>

                      {/* Preço Total do Item */}
                      <span className="font-display font-bold text-sm text-[#C59D5F]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Campo de Notas */}
            {items.length > 0 && (
              <div className="pt-2">
                <label className="block text-[11px] font-semibold text-[#062B21] mb-1 font-sans">
                  ¿Alguna consulta sobre tu pedido o talla? (opcional):
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej: Dudas con mi talla, indicaciones de envío..."
                  className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-[#C59D5F]/30 bg-white text-[#062B21] placeholder:text-slate-400 focus:outline-none focus:border-[#C59D5F]"
                />
              </div>
            )}
          </div>

          {/* Rodapé do Carrinho com Subtotal e Botão WhatsApp */}
          {items.length > 0 && (
            <div className="p-6 bg-white border-t border-[#C59D5F]/20 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-bold text-[#062B21] font-display uppercase tracking-wider">
                  Subtotal:
                </span>
                <span className="font-display text-2xl font-bold text-[#C59D5F]">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <p className="text-[11px] text-[#062B21]/70 leading-tight font-sans">
                El costo de envío y la confirmación de disponibilidad se coordinan de inmediato al confirmar por WhatsApp.
              </p>

              <button
                onClick={handleCheckout}
                className="w-full py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-2.5 transition-all hover:scale-[1.01] active:scale-95 cursor-pointer"
              >
                <MessageCircle size={19} />
                <span>Confirmar Pedido por WhatsApp</span>
              </button>

              <button
                onClick={closeCart}
                className="w-full py-2 text-center text-xs font-semibold text-[#062B21]/80 hover:text-[#C59D5F] transition-colors font-sans"
              >
                Seguir explorando la tienda
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
