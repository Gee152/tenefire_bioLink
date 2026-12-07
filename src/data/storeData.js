/**
 * Dados Oficiais da Loja - Tenerife Beach (@tenerife_beach)
 * Dados extraídos do perfil oficial do Instagram: https://www.instagram.com/tenerife_beach/
 * 
 * Bio Oficial:
 * 🌴 TENERIFEBEACH
 * 🇧🇷 Moda playa brasileña, piezas exclusivas.
 * 📍 Tienda online en Tenerife.
 * 📦 Envío a todas las Islas Canarias 🇮🇨 y Europa
 */

export const STORE_CONFIG = {
  name: "Tenerife Beach",
  shortName: "Tenerife Beach",
  officialTitle: "TENERIFE/CANARIAS MODA PLAYA",
  tagline: "Moda Playa Brasileña, Piezas Exclusivas",
  bio: [
    "🌴 TENERIFEBEACH",
    "🇧🇷 Moda playa brasileña, piezas exclusivas.",
    "📍 Tienda online en Tenerife.",
    "📦 Envío a todas Islas Canarias 🇮🇨 y península",
  ],
  bioText: "Moda playa brasileña, piezas exclusivas. Tienda online en Tenerife con envío a todas Islas Canarias 🇮🇨 y península.",
  location: "Tenerife, Islas Canarias 🇮🇨",
  shippingInfo: "Envío a todas Islas Canarias 🇮🇨 y península",
  announcement: "🌴 Tienda Online en Tenerife • Envío a todas Islas Canarias 🇮🇨 y península • Piezas Exclusivas Hechas a Mano ✨",
  logo: "./logo-tenerife-beach.png",
  instagram: "@tenerife_beach",
  instagramUrl: "https://www.instagram.com/tenerife_beach/",
  whatsappNumber: "34612345678",
  currency: "€",
  currencyPosition: "after",
  email: "contacto@tenerifebeach.es",
};

export const formatPrice = (value) => {
  if (typeof value !== 'number') return `${value} €`;
  return `${value.toFixed(2).replace('.', ',')} €`;
};

export const CATEGORIES = [
  {
    id: "todos",
    name: "Todos los Modelos",
    slug: "todos",
    description: "Colección completa de moda de playa brasileña artesanal",
    image: "./products/biquini-cacau-dourado-1.png",
  },
  {
    id: "bikinis",
    name: "Bikinis bañadores protección UV 50",
    slug: "bikinis",
    description: "Piezas exclusivas con cortes brasileños, macramé y cristales",
    image: "./products/biquini-safira-dourada-1.png",
  },
  {
    id: "vestidos",
    name: "Vestidos, Batas & Kimonos",
    slug: "vestidos",
    description: "Elegancia playera, frescura y tejidos de caída impecable",
    image: "./products/vestido-atardecer-naranja-1.png",
    imagePosition: "center 55%",
  },
  {
    id: "conjuntos",
    name: "Conjuntos Exclusivos",
    slug: "conjuntos",
    description: "Looks completos diseñados para destacar en la playa o resort",
    image: "./products/conjunto-jade-glow-verde-salvia-1.jpeg",
  },
  {
    id: "accesorios",
    name: "Faldas, Pareos & Pantalonas",
    slug: "accesorios",
    description: "Pareos versátiles, faldas macramé y piezas de verano",
    image: "./products/pareo-encanto-nordestino-1.png",
  },
    {
    id: "Colección Bañadores familia",
    name: "Colección Bañadores familia papa mamá y niños inguales protección UV 50",
    slug: "conjuntos",
    description: "Pareos versátiles, faldas macramé y piezas de verano",
    image: "./products/pareo-encanto-nordestino-1.png",
  },
];

export const PRODUCTS = [
  {
    "id": "conjunto-oro-champan",
    "name": "Conjunto Oro Champán",
    "category": "edicion-limitada",
    "categoryLabel": "Colección exclusiva · Edición limitada",
    "price": 49.9,
    "image": "./products/conjunto-oro-champan-edicion-limitada-1.jpeg",
    "images": [
      "./products/conjunto-oro-champan-edicion-limitada-1.jpeg",
      "./products/conjunto-oro-champan-edicion-limitada-2.jpeg",
      "./products/conjunto-oro-champan-edicion-limitada-3.jpeg",
      "./products/conjunto-oro-champan-edicion-limitada-4.jpeg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Conjunto de edición limitada en tono oro champán con acabado artesanal de lujo y caída fluida. Pieza exclusiva para destacar en resorts y eventos de verano.",
    "featured": true,
    "tag": "Edición Limitada",
    "inStock": true
  },
  {
    "id": "bikini-champan-lux",
    "name": "Bikini Champán Lux",
    "category": "edicion-limitada",
    "categoryLabel": "Colección exclusiva · Edición limitada",
    "price": 39.9,
    "image": "./products/bikini-champan-lux-edicion-limitada-1.jpeg",
    "images": [
      "./products/bikini-champan-lux-edicion-limitada-1.jpeg",
      "./products/bikini-champan-lux-edicion-limitada-2.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 40"
    ],
    "description": "Bikini de edición limitada en tono champán luminoso con brillo sutil y corte anatómico brasileño. Confección exclusiva y ajuste perfecto.",
    "featured": true,
    "tag": "Edición Limitada",
    "inStock": true
  },
  {
    "id": "vestido-perla-de-sal",
    "name": "Vestido Perla de Sal",
    "category": "edicion-limitada",
    "categoryLabel": "Colección exclusiva · Edición limitada",
    "price": 44.9,
    "image": "./products/vestido-perla-de-sal-edicion-limitada-1.jpeg",
    "images": [
      "./products/vestido-perla-de-sal-edicion-limitada-1.jpeg",
      "./products/vestido-perla-de-sal-edicion-limitada-2.jpeg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Vestido artesanal de edición limitada en tono perla luminoso con tejido vaporoso y detalles exclusivos de diseño brasileño.",
    "featured": true,
    "tag": "Edición Limitada",
    "inStock": true
  },
  {
    "id": "bikini-fucsia-tropical",
    "name": "Bikini Fucsia Tropical",
    "category": "edicion-limitada",
    "categoryLabel": "Colección exclusiva · Edición limitada",
    "price": 42.9,
    "image": "./products/bikini-fucsia-tropical-1.jpg",
    "images": [
      "./products/bikini-fucsia-tropical-1.jpg",
      "./products/bikini-fucsia-tropical-2.jpg",
      "./products/bikini-fucsia-tropical-3.jpg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bikini brasileño en tono fucsia vibrante con copa estructurada con aro, tirantes trenzados y braguita anatómica con detalle lateral. Confección artesanal de lujo.",
    "featured": true,
    "tag": "Edición Limitada",
    "inStock": true
  },
  {
    "id": "banador-diosa-macrame",
    "name": "Bañador Diosa Macramé",
    "category": "bikinis",
    "categoryLabel": "Bañadores",
    "price": 49.9,
    "image": "./products/banador-diosa-macrame-1.jpeg",
    "images": [
      "./products/banador-diosa-macrame-1.jpeg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bañador entero de una pieza con trabajo artesanal en macramé en cintura y escote. Corte estilizador y diseño icónico.",
    "featured": true,
    "tag": "Exclusivo",
    "inStock": true
  },
  {
    "id": "banador-esmeralda-cristal",
    "name": "Bañador Esmeralda Cristal",
    "category": "bikinis",
    "categoryLabel": "Bañadores",
    "price": 49.9,
    "image": "./products/banador-esmeralda-cristal-1.jpeg",
    "images": [
      "./products/banador-esmeralda-cristal-1.jpeg",
      "./products/banador-esmeralda-cristal-2.jpeg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bañador verde oliva con destellos de brillo y cristales incrustados a mano. Una joya para lucir en los mejores beach clubs.",
    "featured": true,
    "tag": "Lujo",
    "inStock": true
  },
  {
    "id": "bikini-concha-carioca",
    "name": "Bikini Concha Carioca",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 36.9,
    "image": "./products/bikini-concha-carioca-1.png",
    "images": [
      "./products/bikini-concha-carioca-1.png",
      "./products/bikini-concha-carioca-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bikini con top estructurado en forma de concha marina y accesorio central dorado. El espíritu de Río de Janeiro en cada puntada.",
    "featured": true,
    "tag": "Favorito",
    "inStock": true
  },
  {
    "id": "biquini-cacau-dourado",
    "name": "Biquíni Cacau Dourado",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 42.9,
    "image": "./products/biquini-cacau-dourado-1.png",
    "images": [
      "./products/biquini-cacau-dourado-1.png",
      "./products/biquini-cacau-dourado-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Biquíni artesanal en tono cacao con brillo satinado sutil. Confección manual brasileña que realza las curvas con comodidad y elegancia natural.",
    "featured": true,
    "tag": "Bestseller",
    "inStock": true
  },
  {
    "id": "biquini-flor-de-ipanema",
    "name": "Biquíni Flor de Ipanema",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 44.9,
    "image": "./products/biquini-flor-de-ipanema-1.png",
    "images": [
      "./products/biquini-flor-de-ipanema-1.png",
      "./products/biquini-flor-de-ipanema-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Confección artesanal con detalle floral modelador y calce brasileño de ajuste perfecto. Una pieza única y luminosa.",
    "featured": true,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "biquini-safira-dourada",
    "name": "Biquíni Safira Dourada",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 49.9,
    "image": "./products/biquini-safira-dourada-1.png",
    "images": [
      "./products/biquini-safira-dourada-1.png",
      "./products/biquini-safira-dourada-2.png",
      "./products/biquini-safira-dourada-3.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Conjunto de biquíni exclusivo en azul zafiro con finos filamentos dorados artesanales. Confort superior y brillo bajo el sol.",
    "featured": true,
    "tag": "Edición Limitada",
    "inStock": true
  },
  {
    "id": "bata-encanto-brillo-brasileno",
    "name": "Bata Encanto Brillo Brasileño",
    "category": "vestidos",
    "categoryLabel": "Batas & Salidas",
    "price": 34.9,
    "image": "./products/bata-encanto-brillo-brasileno-1.png",
    "images": [
      "./products/bata-encanto-brillo-brasileno-1.png",
      "./products/bata-encanto-brillo-brasileno-2.png",
      "./products/bata-encanto-brillo-brasileno-3.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bata ligera de caída fluida con toque sutil de brillo. Ideal para salidas de playa o atardeceres de verano con elegancia sofisticada.",
    "featured": true,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "bata-riviera-pink",
    "name": "Bata Riviera Pink",
    "category": "vestidos",
    "categoryLabel": "Batas & Salidas",
    "price": 39.9,
    "image": "./products/bata-riviera-pink-1.png",
    "images": [
      "./products/bata-riviera-pink-1.png",
      "./products/bata-riviera-pink-2.png",
      "./products/bata-riviera-pink-3.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bata veraniega en tono rosa vibrante con textura fresca y diseño playero exclusivo de confección brasileña.",
    "featured": true,
    "tag": "Tendencia",
    "inStock": true
  },
  {
    "id": "bossa-de-ipanema-macrame",
    "name": "Bossa de Ipanema Macramé",
    "category": "vestidos",
    "categoryLabel": "Alta Costura Artesanal",
    "price": 59.9,
    "image": "./products/bossa-de-ipanema-macrame-1.png",
    "images": [
      "./products/bossa-de-ipanema-macrame-1.png",
      "./products/bossa-de-ipanema-macrame-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Pieza maestra confeccionada 100% a mano con nudos de macramé de precisión. Elegancia carioca de alto impacto visual.",
    "featured": true,
    "tag": "Exclusivo",
    "inStock": true
  },
  {
    "id": "kimono-bossa-luxe",
    "name": "Kimono Bossa Luxe",
    "category": "vestidos",
    "categoryLabel": "Kimonos & Salidas",
    "price": 29.9,
    "image": "./products/kimono-bossa-luxe-1.png",
    "images": [
      "./products/kimono-bossa-luxe-1.png",
      "./products/kimono-bossa-luxe-2.png"
    ],
    "sizes": [
      "Única"
    ],
    "description": "Kimono playero ligero y sedoso con mangas fluidas y caída etérea. La prenda infaltable sobre qualquer biquíni.",
    "featured": true,
    "tag": "Imperdible",
    "inStock": true
  },
  {
    "id": "vestido-atardecer-naranja",
    "name": "Vestido Atardecer Naranja",
    "category": "vestidos",
    "categoryLabel": "Vestidos",
    "price": 43.9,
    "image": "./products/vestido-atardecer-naranja-1.png",
    "images": [
      "./products/vestido-atardecer-naranja-1.png",
      "./products/vestido-atardecer-naranja-2.jpeg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Vestido largo en gasa de seda con degradé en tonos atardecer. Espalda descubierta con lazo regulable.",
    "imagePosition": "center 70%",
    "featured": true,
    "tag": "Bestseller",
    "inStock": true
  },
  {
    "id": "vestido-azul-noronha",
    "name": "Vestido Azul Noronha",
    "category": "vestidos",
    "categoryLabel": "Vestidos",
    "price": 39.9,
    "image": "./products/vestido-azul-noronha-1.png",
    "images": [
      "./products/vestido-azul-noronha-1.png",
      "./products/vestido-azul-noronha-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Edición limitada inspirada en las aguas cristalinas de Fernando de Noronha. Corte midi con vuelo y tirantes finos.",
    "featured": true,
    "tag": "Edición Limitada",
    "inStock": true
  },
  {
    "id": "vestido-encanto-de-safira",
    "name": "Vestido Encanto de Safira",
    "category": "vestidos",
    "categoryLabel": "Vestidos",
    "price": 39.9,
    "image": "./products/vestido-encanto-de-safira-1.png",
    "images": [
      "./products/vestido-encanto-de-safira-1.png",
      "./products/vestido-encanto-de-safira-2.png",
      "./products/vestido-encanto-de-safira-3.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Vestido veraniego en azul safira con delicados tirantes y silueta ligera que se mueve con la brisa marina.",
    "featured": true,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "conjunto-jade-glow-verde-salvia",
    "name": "Conjunto Jade Glow Salvia",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 59.9,
    "image": "./products/conjunto-jade-glow-verde-salvia-1.jpeg",
    "images": [
      "./products/conjunto-jade-glow-verde-salvia-1.jpeg",
      "./products/conjunto-jade-glow-verde-salvia-2.jpeg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Body cruzado en tejido salvia brillante con pantalón fluido a juego. Look completo sofisticado para eventos diurnos y noche.",
    "featured": true,
    "tag": "Lujo",
    "inStock": true
  },
  {
    "id": "conjunto-mar-de-menta",
    "name": "Conjunto Mar de Menta",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 54.9,
    "image": "./products/conjunto-mar-de-menta-1.png",
    "images": [
      "./products/conjunto-mar-de-menta-1.png",
      "./products/conjunto-mar-de-menta-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Verde menta pastel con detalles artesanales en lazo. Fresco, juvenil y elegante para paseos en barco o playa.",
    "featured": true,
    "tag": "Favorito",
    "inStock": true
  },
  {
    "id": "pareo-encanto-nordestino",
    "name": "Pareô Encanto Nordestino",
    "category": "accesorios",
    "categoryLabel": "Pareos Artesanales",
    "price": 29.9,
    "image": "./products/pareo-encanto-nordestino-1.png",
    "images": [
      "./products/pareo-encanto-nordestino-1.png",
      "./products/pareo-encanto-nordestino-2.png",
      "./products/pareo-encanto-nordestino-3.png",
      "./products/pareo-encanto-nordestino-4.png",
      "./products/pareo-encanto-nordestino-5.png"
    ],
    "sizes": [
      "Única"
    ],
    "description": "Pareo versátil con sutil brillo satinado y accesorio artesanal de sujeción incluido. Múltiples formas de amarre para crear looks infinitos.",
    "featured": true,
    "tag": "Colección Completa",
    "inStock": true
  },
  {
    "id": "banador-flor-de-fuego",
    "name": "Bañador Flor de Fuego",
    "category": "bikinis",
    "categoryLabel": "Bañadores",
    "price": 45.9,
    "image": "./products/banador-flor-de-fuego-1.png",
    "images": [
      "./products/banador-flor-de-fuego-1.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bañador con estampado botánico ardiente y escote favorecedor. Tejido elástico premium resistente al cloro y agua marina.",
    "featured": false,
    "tag": null,
    "inStock": true
  },
  {
    "id": "banador-oro-negro",
    "name": "Bañador Oro Negro",
    "category": "bikinis",
    "categoryLabel": "Bañadores",
    "price": 44.9,
    "image": "./products/banador-oro-negro-1.png",
    "images": [
      "./products/banador-oro-negro-1.png",
      "./products/banador-oro-negro-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bañador negro profundo con detalles dorados y corte modelador. Sofisticación absoluta para cualquier ocasión playera.",
    "featured": false,
    "tag": "Atemporal",
    "inStock": true
  },
  {
    "id": "bikini-concha-marron",
    "name": "Bikini Concha Marrón",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 45.9,
    "image": "./products/bikini-concha-marron-1.png",
    "images": [
      "./products/bikini-concha-marron-1.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Top con copa preformada y braguitas de talle favorecedor en tono tierra cálido con textura acanalada de alta calidad.",
    "featured": false,
    "tag": null,
    "inStock": true
  },
  {
    "id": "bikini-escarlata-macrame-curvy",
    "name": "Bikini Escarlata Macramé Curvy",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 45.9,
    "image": "./products/bikini-escarlata-macrame-curvy-1.png",
    "images": [
      "./products/bikini-escarlata-macrame-curvy-1.png",
      "./products/bikini-escarlata-macrame-curvy-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Diseñado especialmente para brindar sujeción impecable y confort sin perder la estética artesanal del macramé brasileño.",
    "featured": false,
    "tag": "Curvy Fit",
    "inStock": true
  },
  {
    "id": "bikini-luna-negra",
    "name": "Bikini Luna Negra",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 45.9,
    "image": "./products/bikini-luna-negra-1.png",
    "images": [
      "./products/bikini-luna-negra-1.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Elegancia clásica minimalista en negro intenso con tirantes trenzados a mano. Versátil y siempre favorecedor.",
    "featured": false,
    "tag": null,
    "inStock": true
  },
  {
    "id": "bikini-perla-crema",
    "name": "Bikini Perla Crema",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 45.9,
    "image": "./products/bikini-perla-crema-1.png",
    "images": [
      "./products/bikini-perla-crema-1.png",
      "./products/bikini-perla-crema-2.jpeg"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Tono marfil nacarado con aplicación de perlas artesanales resistentes al agua. Delicadeza y lujo sutil.",
    "featured": false,
    "tag": "Novias & Resort",
    "inStock": true
  },
  {
    "id": "bikini-rubi",
    "name": "Bikini Rubí",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 44.9,
    "image": "./products/bikini-rubi-1.png",
    "images": [
      "./products/bikini-rubi-1.png",
      "./products/bikini-rubi-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bikini en vibrante tono rubí brasileño con copa anatómica y acabados de lujo que realzan el bronceado y la silueta.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "bikini-verde-esmeralda",
    "name": "Bikini Verde Esmeralda",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 39.9,
    "image": "./products/bikini-verde-esmeralda-1.png",
    "images": [
      "./products/bikini-verde-esmeralda-1.png",
      "./products/bikini-verde-esmeralda-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Color verde bosque tropical con tirantes ajustables y calzón de corte medio brasileño con costuras invisibles.",
    "featured": false,
    "tag": "Tenerife Fav",
    "inStock": true
  },
  {
    "id": "bikini-zafiro-trenzado-artesanal",
    "name": "Bikini Zafiro Trenzado Artesanal",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 34.9,
    "image": "./products/bikini-zafiro-trenzado-artesanal-1.png",
    "images": [
      "./products/bikini-zafiro-trenzado-artesanal-1.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Azul océano intenso con trenzado manual que abraza la silueta. Detalle de hilo dorado sutil en los nudos.",
    "featured": false,
    "tag": "Artesanal",
    "inStock": true
  },
  {
    "id": "maio-encanto-tropical",
    "name": "Maiô Encanto Tropical",
    "category": "bikinis",
    "categoryLabel": "Bañadores",
    "price": 39.9,
    "image": "./products/maio-encanto-tropical-1.png",
    "images": [
      "./products/maio-encanto-tropical-1.png",
      "./products/maio-encanto-tropical-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bañador entero con diseño ergonómico y escote favorecedor. Estilo brasileño con máxima comodidad para nadar y relajarse.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "bluson-largo-dunas",
    "name": "Blusón Largo Dunas",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 44.9,
    "image": "./products/bluson-largo-dunas-1.jpeg?v=3",
    "images": [
      "./products/bluson-largo-dunas-1.jpeg?v=3",
      "./products/bluson-largo-dunas-2.png?v=3"
    ],
    "sizes": [
      "Única"
    ],
    "description": "Cobertor de playa nude translúcido con sutil brillo dorado y mangas fluidas. Caída suelta y elegante para combinar sobre cualquier traje de baño.",
    "imagePosition": "center 35%",
    "featured": false,
    "tag": "Glamour",
    "inStock": true
  },
  {
    "id": "bikini-moka-glow",
    "name": "Bikini Moka Glow",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 42.9,
    "image": "./products/bikini-moka-glow-1.jpeg?v=4",
    "images": [
      "./products/bikini-moka-glow-1.jpeg?v=4"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Bikini artesanal en tono marrón chocolate con brillo sutil. Top drapeado con lazada al cuello y braguita de corte favorecedor.",
    "imagePosition": "center 55%",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "vestido-esmeralda-tropical",
    "name": "Vestido Esmeralda Tropical",
    "category": "vestidos",
    "categoryLabel": "Vestidos",
    "price": 39.9,
    "image": "./products/vestido-esmeralda-tropical-1.png",
    "images": [
      "./products/vestido-esmeralda-tropical-1.png",
      "./products/vestido-esmeralda-tropical-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Estampado de hojas tropicales sobre fondo blanco puro. Abertura lateral para un andar fluido y sensual.",
    "featured": false,
    "tag": null,
    "inStock": true
  },
  {
    "id": "conjunto-encanto-del-nordeste",
    "name": "Conjunto Encanto del Nordeste",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 39.9,
    "image": "./products/conjunto-encanto-del-nordeste-1.png",
    "images": [
      "./products/conjunto-encanto-del-nordeste-1.png",
      "./products/conjunto-encanto-del-nordeste-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Dos piezas combinadas con textura artesanal y calidez nordestina. Cómodo, fresco e infinitamente combinable.",
    "featured": false,
    "tag": "Conjunto",
    "inStock": true
  },
  {
    "id": "conjunto-flor-de-fuego",
    "name": "Conjunto Flor de Fuego",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 69.9,
    "image": "./products/conjunto-flor-de-fuego-1.png",
    "images": [
      "./products/conjunto-flor-de-fuego-1.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Set completo de tres piezas: bikini + falda pareo estampada a juego en tonos rojizos tropicales.",
    "featured": false,
    "tag": "Set Completo",
    "inStock": true
  },
  {
    "id": "trenza-negra",
    "name": "Trenza Negra",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 54.9,
    "image": "./products/trenza-negra-1.png?v=2",
    "images": [
      "./products/trenza-negra-1.png?v=2"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Set completo de top y falda a juego con detalhes de trenzado artesanal. Ideal para veladas frente al mar.",
    "featured": false,
    "tag": null,
    "inStock": true
  },
  {
    "id": "falda-macrame-tierra",
    "name": "Falda Macramé Tierra",
    "category": "accesorios",
    "categoryLabel": "Faldas & Pareos",
    "price": 49.9,
    "image": "./products/falda-macrame-tierra-1.png",
    "images": [
      "./products/falda-macrame-tierra-1.png"
    ],
    "sizes": [
      "Única"
    ],
    "description": "Falda confeccionada enteramente a mano con cordones de algodón en tono tierra y flecos fluidos.",
    "featured": false,
    "tag": "100% Hecho a Mano",
    "inStock": true
  },
  {
    "id": "falda-trenza-negra",
    "name": "Falda Trenza Negra",
    "category": "accesorios",
    "categoryLabel": "Faldas & Pareos",
    "price": 34.9,
    "image": "./products/falda-trenza-negra-1.png?v=2",
    "images": [
      "./products/falda-trenza-negra-1.png?v=2",
      "./products/falda-trenza-negra-2.png?v=2"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Falda corta envolvente con detalle de trenzado artesanal en la cintura. Cierre ajustable con lazada lateral.",
    "featured": false,
    "tag": null,
    "inStock": true
  },
  {
    "id": "pantalona-encanto-esmeralda",
    "name": "Pantalona Encanto Esmeralda",
    "category": "accesorios",
    "categoryLabel": "Pantalonas & Salidas",
    "price": 29.9,
    "image": "./products/pantalona-encanto-esmeralda-1.png",
    "images": [
      "./products/pantalona-encanto-esmeralda-1.png",
      "./products/pantalona-encanto-esmeralda-2.png"
    ],
    "sizes": [
      "Viste de 42 a 48"
    ],
    "description": "Pantalón amplio de tejido vaporoso en verde esmeralda con cintura elástica confortable. Elegancia relajada para el verano.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "conjunto-aquarela",
    "name": "Conjunto Aquarela",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 64.9,
    "image": "./products/conjunto-aquarela-1.jpeg",
    "images": [
      "./products/conjunto-aquarela-1.jpeg",
      "./products/conjunto-aquarela-2.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bata larga estampada de caída fluida combinada con bikini azul marino de trenzado artesanal. Un look completo lleno de frescura y sofisticación brasileña.",
    "featured": true,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "conjunto-completo-ipe-rosa",
    "name": "Conjunto Completo Ipê Rosa",
    "category": "conjuntos",
    "categoryLabel": "Packs Exclusivos",
    "price": 74.9,
    "image": "./products/conjunto-completo-ipe-rosa-2.jpeg",
    "images": [
      "./products/conjunto-completo-ipe-rosa-2.jpeg",
      "./products/conjunto-completo-ipe-rosa-3.jpeg",
      "./products/conjunto-completo-ipe-rosa-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Set completo de tres piezas con pantalón fluido, top y bikini a juego. Una propuesta sofisticada y versátil de la playa al atardecer.",
    "featured": true,
    "tag": "Set Completo",
    "inStock": true
  },
  {
    "id": "vestido-flor-de-sal",
    "name": "Vestido Flor de Sal",
    "category": "vestidos",
    "categoryLabel": "Vestidos",
    "price": 54.9,
    "image": "./products/vestido-flor-de-sal-1.jpeg",
    "images": [
      "./products/vestido-flor-de-sal-1.jpeg",
      "./products/vestido-flor-de-sal-2.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Vestido de crochet artesanal tejido a mano con delicado detalle de madera natural. Frescura y autenticidad brasileña.",
    "featured": true,
    "tag": "Artesanal",
    "inStock": true
  },
  {
    "id": "conjunto-bikini-pareo-macrame",
    "name": "Conjunto Bikini + Pareo de Macramé",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 69.9,
    "image": "./products/conjunto-bikini-pareo-macrame-1.jpeg",
    "images": [
      "./products/conjunto-bikini-pareo-macrame-1.jpeg",
      "./products/bikini-artesanal-solo-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Look playero completo compuesto por bikini de corte brasileño y pareo tejido artesanalmente en macramé.",
    "featured": true,
    "tag": "100% Hecho a Mano",
    "inStock": true
  },
  {
    "id": "conjunto-jacaranda",
    "name": "Conjunto Jacarandá",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 64.9,
    "image": "./products/conjunto-jacaranda-1.jpeg",
    "images": [
      "./products/conjunto-jacaranda-1.jpeg",
      "./products/biquini-ebano-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Vestido de tul estampado combinado con bikini negro clásico de ajuste perfecto. Sofisticación y contraste irresistible.",
    "featured": false,
    "tag": "Glamour",
    "inStock": true
  },
  {
    "id": "maio-alvorada",
    "name": "Maiô Alvorada",
    "category": "bikinis",
    "categoryLabel": "Bañadores",
    "price": 39.9,
    "image": "./products/maio-alvorada-1.jpeg",
    "images": [
      "./products/maio-alvorada-1.jpeg",
      "./products/maio-alvorada-2.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bañador enterizo de diseño sofisticado con detalles dorados luminosos que realzan la figura con elegancia.",
    "featured": false,
    "tag": "Lujo",
    "inStock": true
  },
  {
    "id": "conjunto-capim-dourado",
    "name": "Conjunto Capim Dourado",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 54.9,
    "image": "./products/conjunto-capim-dourado-1.jpeg",
    "images": [
      "./products/conjunto-capim-dourado-1.jpeg",
      "./products/conjunto-capim-dourado-2.jpeg",
      "./products/conjunto-capim-dourado-3.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Conjunto de top y falda tejidos en crochet artesanal con flecos fluidos que aportan movimiento y elegancia bohemia de lujo.",
    "featured": true,
    "tag": "100% Hecho a Mano",
    "inStock": true
  },
  {
    "id": "conjunto-conchas-mar",
    "name": "Conjunto Conchas del Mar",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 49.9,
    "image": "./products/conjunto-conchas-mar-1.jpg",
    "images": [
      "./products/conjunto-conchas-mar-1.jpg",
      "./products/conjunto-conchas-mar-2.jpg",
      "./products/conjunto-conchas-mar-3.jpg"
    ],
    "sizes": [
      "Viste del 38 al 44"
    ],
    "description": "Conjunto de bikini cintura alta con top fruncido de lazada frontal y bata estampada a juego con motivos marinos. Frescura y estilo brasileño para destacar en la playa.",
    "featured": true,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "biquini-ebano",
    "name": "Biquíni Ébano",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 29.9,
    "image": "./products/biquini-ebano-1.jpeg",
    "images": [
      "./products/biquini-ebano-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bikini negro esencial de corte brasileño favorecedor, confeccionado con tejido suave y elástico de alta calidad.",
    "featured": false,
    "tag": "Atemporal",
    "inStock": true
  },
  {
    "id": "conjunto-iracema",
    "name": "Conjunto Iracema",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 54.9,
    "image": "./products/conjunto-iracema-1.jpeg",
    "images": [
      "./products/conjunto-iracema-1.jpeg",
      "./products/conjunto-iracema-2.jpeg",
      "./products/conjunto-iracema-3.jpeg",
      "./products/conjunto-iracema-4.jpeg"
    ],
    "sizes": [
      "Única"
    ],
    "description": "Conjunto de bikini brasileño acompañado de bata de tul estampada con transparencias delicadas y movimiento vaporoso.",
    "featured": true,
    "tag": "Exclusivo",
    "inStock": true
  },
  {
    "id": "vestido-ninfa",
    "name": "Vestido Ninfa",
    "category": "vestidos",
    "categoryLabel": "Vestidos",
    "price": 54.9,
    "image": "./products/vestido-ninfa-1.jpeg",
    "images": [
      "./products/vestido-ninfa-1.jpeg",
      "./products/vestido-ninfa-2.jpeg"
    ],
    "sizes": [
      "Única"
    ],
    "description": "Vestido de crochet artesanal con flecos fluidos y espalda abierta escotada para brillar en resorts y atardeceres junto al mar.",
    "featured": true,
    "tag": "100% Hecho a Mano",
    "inStock": true
  },
  {
    "id": "bata-aquarela",
    "name": "Bata Aquarela",
    "category": "vestidos",
    "categoryLabel": "Batas & Salidas",
    "price": 34.9,
    "image": "./products/bata-aquarela-1.jpeg",
    "images": [
      "./products/bata-aquarela-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bata estampada de tejido ligero y vaporoso con diseño vibrante. Ideal para llevar sobre tu bikini favorito en la playa o resort.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "conjunto-ipe-rosa",
    "name": "Conjunto Ipê Rosa",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 54.9,
    "image": "./products/conjunto-ipe-rosa-1.jpeg",
    "images": [
      "./products/conjunto-ipe-rosa-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Conjunto elegante de pantalón ligero y top coordinado en tono Ipê Rosa con diseño fresco y caída natural.",
    "imagePosition": "center 40%",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "conjunto-carnauba",
    "name": "Conjunto Carnaúba",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 49.9,
    "image": "./products/conjunto-carnauba-1.jpeg",
    "images": [
      "./products/conjunto-carnauba-1.jpeg",
      "./products/conjunto-carnauba-2.jpeg",
      "./products/conjunto-carnauba-3.jpeg"
    ],
    "sizes": [
      "Única"
    ],
    "description": "Bikini brasileño combinado con pareo a juego de caída impecable. Versatilidad y estilo tropical para brillar bajo el sol.",
    "featured": false,
    "tag": "Conjunto",
    "inStock": true
  },
  {
    "id": "maio-marajo",
    "name": "Maiô Marajó",
    "category": "bikinis",
    "categoryLabel": "Bañadores",
    "price": 36.9,
    "image": "./products/maio-marajo-1.jpeg",
    "images": [
      "./products/maio-marajo-1.jpeg",
      "./products/maio-marajo-2.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bañador asimétrico de corte moderno con detalle dorado y ajuste anatómico brasileño para un look chic dentro y fuera del agua.",
    "featured": false,
    "tag": "Tendencia",
    "inStock": true
  },
  {
    "id": "conjunto-vestido-macrame-bambu",
    "name": "Conjunto Macramé Bambú",
    "category": "conjuntos",
    "categoryLabel": "Conjuntos",
    "price": 79.9,
    "image": "./products/conjunto-vestido-macrame-bambu-1.jpeg",
    "images": [
      "./products/conjunto-vestido-macrame-bambu-1.jpeg",
      "./products/conjunto-vestido-macrame-bambu-2.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Vestido artesanal de macramé con detalles naturales de bambú acompañado de bikini blanco a juego. Alta artesanía brasileña de lujo.",
    "featured": true,
    "tag": "100% Hecho a Mano",
    "inStock": true
  },
  {
    "id": "vestido-jacaranda",
    "name": "Vestido Jacarandá",
    "category": "vestidos",
    "categoryLabel": "Vestidos",
    "price": 44.9,
    "image": "./products/vestido-jacaranda-1.jpeg",
    "images": [
      "./products/vestido-jacaranda-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Vestido de tul estampado ligero y envolvente con transparencia sutil para lucir en la playa, piscina o beach club.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "biquini-safira-trenzado",
    "name": "Biquíni Safira",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 39.9,
    "image": "./products/biquini-safira-trenzado-1.jpeg",
    "images": [
      "./products/biquini-safira-trenzado-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bikini en tono azul marino profundo con delicado trenzado artesanal y corte anatómico brasileño que realza la silueta.",
    "featured": false,
    "tag": "Artesanal",
    "inStock": true
  },
  {
    "id": "biquini-espuma",
    "name": "Biquíni Espuma",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 29.9,
    "image": "./products/biquini-espuma-1.jpeg",
    "images": [
      "./products/biquini-espuma-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bikini blanco luminoso de corte brasileño minimalista y atemporal. Ideal para resaltar el bronceado con elegancia.",
    "featured": false,
    "tag": "Atemporal",
    "inStock": true
  },
  {
    "id": "pareo-macrame",
    "name": "Pareo de Macramé",
    "category": "accesorios",
    "categoryLabel": "Faldas & Pareos",
    "price": 44.9,
    "image": "./products/pareo-macrame-1.jpeg",
    "images": [
      "./products/pareo-macrame-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Pareo artesanal tejido a mano en macramé con caída fluida y textura única para elevar cualquier conjunto de baño.",
    "featured": false,
    "tag": "Artesanal",
    "inStock": true
  },
  {
    "id": "pantalon-luar",
    "name": "Pantalón Luar",
    "category": "accesorios",
    "categoryLabel": "Pantalonas & Salidas",
    "price": 27.9,
    "image": "./products/pantalon-luar-1.jpeg",
    "images": [
      "./products/pantalon-luar-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Pantalón playero ligero de caída fluida y cintura confortable, ideal para complementar tus bikinis con estilo.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "biquini-nuvem",
    "name": "Biquíni Nuvem",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 29.9,
    "image": "./products/biquini-nuvem-1.jpeg",
    "images": [
      "./products/biquini-nuvem-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bikini blanco puro de diseño limpio y ajuste cómodo, perfecto para combinar con salidas de macramé o crochet.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "bikini-artesanal-solo",
    "name": "Bikini Carnaúba",
    "category": "bikinis",
    "categoryLabel": "Bikinis",
    "price": 34.9,
    "image": "./products/bikini-artesanal-solo-1.jpeg",
    "images": [
      "./products/bikini-artesanal-solo-1.jpeg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Bikini brasileño de confección exclusiva con corte anatómico y acabado delicado para un ajuste cómodo y favorecedor.",
    "featured": false,
    "tag": "Nuevo",
    "inStock": true
  },
  {
    "id": "conjunto-polvo-de-oro",
    "name": "Conjunto Polvo de Oro",
    "category": "festival",
    "categoryLabel": "Festival",
    "price": 69.9,
    "image": "./products/conjunto-polvo-de-oro-1.jpg",
    "images": [
      "./products/conjunto-polvo-de-oro-1.jpg",
      "./products/conjunto-polvo-de-oro-2.jpg",
      "./products/conjunto-polvo-de-oro-3.jpg"
    ],
    "sizes": [
      "Viste del 38 al 42"
    ],
    "description": "Top + falda dorada con flecos. Ideal para festivales y noches de verano.",
    "imagePosition": "center 60%",
    "featured": true,
    "tag": "Festival",
    "inStock": true
  }
];


export const TRUST_PILLARS = [
  {
    icon: "Truck",
    title: "Envío a todas Islas Canarias 🇮🇨 y península",
    description: "Envíos directos y seguros a todas Islas Canarias (Tenerife, Gran Canaria, etc.) y península.",
  },
  {
    icon: "Sparkles",
    title: "Piezas Exclusivas Brasileñas",
    description: "Moda playa con cortes anatómicos auténticos de Brasil y confección manual en macramé.",
  },
  {
    icon: "MessageSquare",
    title: "Atención Online en Tenerife",
    description: "Asesoría personalizada por WhatsApp e Instagram (@tenerife_beach) para elegir tu talla ideal.",
  },
  {
    icon: "ShieldCheck",
    title: "Garantía & Calidad Prémium",
    description: "Tejidos nobles de alta durabilidad, compras seguras y cambios rápidos y transparentes.",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Maria",
    city: "Santa Cruz de Tenerife",
    rating: 5,
    comment: "maravillosa calidad resistente fue dé vacaciones a Fuerteventura impresionante calidad el bolso sí duda bikini y falda tule que le hay quedado espectacular en el cuerpo que volverá comprar otros mas por calidad ofrecido que le daría otro a cambió que cada ano oferecemos cambio dando o que disfrutado del verano pasado por otro novo sí que tenga que pagar nada ela diçe claramente que por nada . entregaría o que usado para cambió que realizado una comprá maravillosa que ya quiere otros mas y o precio y la cantidad espectacular que da un nota 10",
    product: "Bañador Diosa Macramé",
  }
];

export const generateWhatsAppOrderUrl = (cartItems, customNotes = '') => {
  const phone = STORE_CONFIG.whatsappNumber;
  if (!cartItems || cartItems.length === 0) {
    const text = encodeURIComponent(
      `¡Hola ${STORE_CONFIG.name}! 🌴 Vi su tienda online (@tenerife_beach) y me gustaría información sobre la colección de moda playa brasileña.`
    );
    return `https://wa.me/${phone}?text=${text}`;
  }

  let subtotal = 0;
  const itemsText = cartItems
    .map((item) => {
      const itemTotal = item.price * item.quantity;
      subtotal += itemTotal;
      return `• ${item.quantity}x *${item.name}* (Talla: ${item.size || 'Única'}) - ${formatPrice(itemTotal)}`;
    })
    .join('\n');

  const message = [
    `¡Hola ${STORE_CONFIG.name}! 🌴👙 (@tenerife_beach)`,
    `Me gustaría confirmar el siguiente pedido desde su tienda online:`,
    '',
    itemsText,
    '',
    `💰 *Total estimado: ${formatPrice(subtotal)}*`,
    `📍 *Envío a coordinar (Islas Canarias 🇮🇨 / península)*`,
    customNotes ? `📝 *Nota:* ${customNotes}` : '',
    '',
    `¿Podrían confirmarme disponibilidad para coordinar pago y entrega? ¡Muchas gracias!`,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
