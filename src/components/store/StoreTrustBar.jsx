import React from 'react';
import { Truck, Shield, RefreshCw, MessageCircle } from 'lucide-react';

const PILLARS = [
  {
    icon: Truck,
    title: 'Envío Rápido',
    description: 'Envío a todas Islas Canarias y península',
  },
  {
    icon: Shield,
    title: 'Pago Seguro',
    description: 'Tus transacciones protegidas',
  },
  {
    icon: RefreshCw,
    title: 'Cambios Fáciles',
    description: '30 días para cambio gratis',
  },
  {
    icon: MessageCircle,
    title: 'Soporte WhatsApp',
    description: 'Atención personalizada',
  },
];

export default function StoreTrustBar() {
  return (
    <section id="beneficios" className="bg-[#FBF9F5] border-b border-[#C59D5F]/20 py-10 sm:py-14 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8 sm:gap-8">
          {PILLARS.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={idx}
                style={{ transitionDelay: `${idx * 70}ms` }}
                className="reveal-card flex flex-col items-center text-center space-y-2.5 select-none group"
              >
                <div className="w-14 h-14 rounded-full bg-[#C59D5F]/15 text-[#C59D5F] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <IconComponent size={24} strokeWidth={1.75} />
                </div>
                <h3 className="font-display font-bold text-sm sm:text-base text-[#062B21]">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#062B21]/75 leading-snug font-sans max-w-[200px]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
