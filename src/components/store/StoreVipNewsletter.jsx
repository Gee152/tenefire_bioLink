import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { saveNewsletterLead } from '../../utils/newsletterStorage';

export default function StoreVipNewsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    await saveNewsletterLead(email, 'section');
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section
      id="novedades"
      className="py-16 sm:py-20 bg-[#FBF9F5] text-[#062B21] relative overflow-hidden border-b border-[#C59D5F]/20"
    >
      <div className="max-w-xl mx-auto px-5 sm:px-6 text-center relative z-10 space-y-5">
        <h2 className="reveal-slidedown font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#062B21]">
          Mantente al Día con las Novedades
        </h2>

        <p className="reveal-slidedown delay-100 text-sm sm:text-base text-[#062B21]/75 leading-relaxed font-sans">
          Regístrate y recibe en primera mano nuestras novedades, promociones exclusivas y lanzamientos de nuevas colecciones.
        </p>

        {submitted ? (
          <div className="bg-[#042921] border border-[#C59D5F]/40 rounded-2xl p-4 flex items-center justify-center gap-2.5 text-sm font-medium text-[#E5C378] shadow-lg animate-fadeIn">
            <CheckCircle2 size={18} className="text-emerald-400 shrink-0" />
            <span>¡Gracias por suscribirte! Pronto recibirás nuestras novedades exclusivas.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-2 flex flex-col sm:flex-row items-stretch gap-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu mejor email"
              aria-label="Tu mejor email"
              className="flex-1 px-4 py-3.5 rounded-xl bg-white border border-[#C59D5F]/40 text-sm text-[#062B21] placeholder:text-[#062B21]/45 focus:outline-none focus:border-[#042921] shadow-sm transition-all"
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#C59D5F] via-[#DFC082] to-[#B58C4B] hover:brightness-110 text-[#042921] font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#C59D5F]/25 transition-all active:scale-95 cursor-pointer shrink-0 font-display uppercase tracking-wider"
            >
              <span>Suscribirse</span>
              <ArrowRight size={16} />
            </button>
          </form>
        )}

        <p className="text-xs text-[#062B21]/60 font-sans">
          Al suscribirte, aceptas nuestra Política de Privacidad.
        </p>
      </div>
    </section>
  );
}
