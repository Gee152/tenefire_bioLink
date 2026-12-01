import React, { useState, useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import {
  saveNewsletterLead,
  isNewsletterDismissed,
  setNewsletterDismissed,
} from '../../utils/newsletterStorage';

export default function StoreNewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isNewsletterDismissed()) return undefined;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    if (dontShowAgain) {
      setNewsletterDismissed(true);
    }
    setIsOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !acceptedTerms) return;
    await saveNewsletterLead(email, 'popup');
    setSubmitted(true);
    setEmail('');
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Newsletter Tenerife Beach"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="relative w-full max-w-[380px] sm:max-w-[420px] bg-[#FBF9F5] shadow-2xl overflow-hidden border border-[#C59D5F]/30">
        {/* Botão Fechar */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar newsletter"
          className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-full bg-[#042921]/75 hover:bg-[#042921] text-white transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {/* Foto Editorial Superior */}
        <div className="w-full h-56 sm:h-64 overflow-hidden bg-[#042921]">
          <img
            src="./products/conjunto-oro-champan-edicion-limitada-1.jpeg"
            alt="Tenerife Beach - Moda Playa Brasileña"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Conteúdo e Formulário */}
        <div className="px-6 py-6 sm:px-8 sm:py-7 text-center space-y-4">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-[26px] font-bold tracking-wider uppercase text-[#062B21]">
              NEWSLETTER
            </h2>
            <p className="text-xs sm:text-sm text-[#062B21]/75 leading-relaxed font-sans">
              Llévate un <strong className="text-[#062B21]">10% de descuento</strong> en tu primera compra y únete a nuestra comunidad de Tenerife Beach ✨
            </p>
          </div>

          {submitted ? (
            <div className="bg-[#042921] border border-[#C59D5F]/40 rounded-xl p-4 flex flex-col items-center gap-2 text-xs sm:text-sm text-[#E5C378]">
              <CheckCircle2 size={22} className="text-emerald-400" />
              <span>¡Suscripción confirmada! Pronto recibirás nuestras novedades y tu 10% de descuento.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Introduce tu correo electrónico"
                aria-label="Introduce tu correo electrónico"
                className="w-full px-3.5 py-2.5 bg-white border border-[#C59D5F]/40 text-xs sm:text-sm text-[#062B21] text-center placeholder:text-[#062B21]/45 focus:outline-none focus:border-[#042921] transition-colors"
              />

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-[#C59D5F] via-[#DFC082] to-[#B58C4B] hover:brightness-110 text-[#042921] font-display font-black text-xs uppercase tracking-[0.2em] shadow-md transition-all active:scale-[0.99] cursor-pointer"
              >
                SUSCRIBIRME
              </button>

              <label className="flex items-start justify-center gap-2 text-[11px] text-[#062B21]/70 cursor-pointer pt-1 text-left">
                <input
                  type="checkbox"
                  required
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 accent-[#042921] cursor-pointer"
                />
                <span>Acepto las condiciones generales y la política de privacidad</span>
              </label>
            </form>
          )}

          {/* Não mostrar novamente */}
          <div className="pt-2 border-t border-[#C59D5F]/15 flex justify-end">
            <label className="flex items-center gap-1.5 text-[11px] text-[#062B21]/65 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dontShowAgain}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setDontShowAgain(checked);
                  setNewsletterDismissed(checked);
                }}
                className="accent-[#042921] cursor-pointer"
              />
              <span>No volver a mostrar este mensaje</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
