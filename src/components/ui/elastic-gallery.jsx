import React, { useState } from "react";
import { cn } from "@/lib/utils";

export const STORE_GALLERY_ITEMS = [
  {
    id: "01",
    title: "Pack Zafiro + Tropicália",
    category: "Conjuntos Exclusivos",
    src: "./products/pack-zafiro-tropicalia-1.jpeg",
    alt: "Bikini trenzado artesanal y kimono largo",
  },
  {
    id: "02",
    title: "Blusón Largo Dunas",
    category: "Salidas de Playa",
    src: "./products/bluson-largo-dunas-1.jpeg",
    alt: "Cobertor de playa en tono nude satinado",
  },
  {
    id: "03",
    title: "Vestido Atardecer Naranja",
    category: "Vestidos Artesanales",
    src: "./products/vestido-atardecer-naranja-1.png",
    alt: "Vestido midi de punto calado ligero",
  },
  {
    id: "04",
    title: "Conjunto Jade Glow",
    category: "Edición Limitada",
    src: "./products/conjunto-jade-glow-verde-salvia-1.jpeg",
    alt: "Body esculpido y pantalón palazzo verde salvia",
  },
  {
    id: "05",
    title: "Bañador Diosa Macramé",
    category: "Macramé Hecho a Mano",
    src: "./products/banador-diosa-macrame-1.jpeg",
    alt: "Bañador enterizo tejido en macramé artesanal",
  },
];

export function ElasticGallery({
  items = STORE_GALLERY_ITEMS,
  className = "",
  isHeroBackground = false,
  defaultActiveId,
  onItemClick,
}) {
  // Inicializa na foto central (03 - Vestido Atardecer Naranja)
  const middleIndex = Math.floor(items.length / 2);
  const initialActiveId = defaultActiveId || items[middleIndex]?.id || "03";
  const [activeId, setActiveId] = useState(initialActiveId);

  // Background interativo do Hero: colunas elásticas com proporção e zoom calibrados
  if (isHeroBackground) {
    return (
      <div className={cn("w-full h-full flex flex-row gap-1 select-none overflow-hidden bg-[#1F1710]", className)}>
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <div
              key={item.id}
              onMouseEnter={() => setActiveId(item.id)}
              onClick={() => {
                setActiveId(item.id);
                if (onItemClick) onItemClick(item);
              }}
              className={cn(
                "relative h-full transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] cursor-pointer overflow-hidden group",
                // Proporções equilibradas: evita expansão exagerada que causava zoom excessivo nas fotos
                isActive
                  ? "flex-[3.2] sm:flex-[2.4]"
                  : "flex-[1] sm:flex-[1] sm:hover:flex-[1.35]"
              )}
            >
              {/* Imagem Principal da Coluna: Enquadrada a partir do topo com nitidez e riqueza de detalhes */}
              <img
                src={item.src}
                alt={item.alt}
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out"
                loading="eager"
              />

              {/* Overlay Escuro para Contraste 25% Mais Suave e Límpido */}
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-500",
                  isActive
                    ? "bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-50"
                    : "bg-black/35 group-hover:bg-black/15 opacity-40"
                )}
              />

              {/* Pílula Informativa na Base da Coluna Ativa */}
              <div
                className={cn(
                  "absolute bottom-8 left-4 right-4 sm:left-6 sm:right-6 transition-all duration-500 flex flex-col justify-end pointer-events-none",
                  isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
              >
                <span className="text-[10px] font-extrabold text-[#E68567] uppercase tracking-[0.2em] block mb-1 drop-shadow">
                  {item.category}
                </span>
                <h3 className="text-xs sm:text-sm font-bold text-white font-display drop-shadow line-clamp-1">
                  {item.title}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-3 gap-4", className)}>
      {items.map((item) => (
        <div key={item.id} className="relative rounded-2xl overflow-hidden h-64 group shadow-lg bg-[#2F2218]">
          <img
            src={item.src}
            alt={item.alt}
            className="w-full h-full object-cover object-top transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
            <div>
              <span className="text-xs font-bold text-[#E68567] block">{item.category}</span>
              <h4 className="text-sm font-bold text-white font-display">{item.title}</h4>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
