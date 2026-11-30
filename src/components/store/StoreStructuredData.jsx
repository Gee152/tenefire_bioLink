import { useEffect } from 'react';
import { PRODUCTS, STORE_CONFIG } from '../../data/storeData';

/**
 * Inyecta dinámicamente en <head> datos estructurados Schema.org (ItemList + Product + Offer)
 * optimizados para Google Rich Results, Google Shopping e indexación por motores de IA (GEO).
 */
export default function StoreStructuredData() {
  useEffect(() => {
    const baseUrl = 'https://tenerifebeach.es';

    const itemListSchema = {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Catálogo de Bikinis Brasileños y Moda Playa de Lujo - Tenerife Beach',
      description:
        'Bikinis brasileños artesanales, vestidos de playa y conjuntos de edición limitada en Tenerife, Islas Canarias, España y Europa.',
      numberOfItems: PRODUCTS.length,
      itemListElement: PRODUCTS.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Product',
          name: product.name,
          description: `${product.description} Disponible en Tenerife, Islas Canarias, España y Europa.`,
          image: `${baseUrl}${product.image}`,
          sku: product.id,
          category: product.categoryLabel || 'Moda Playa Brasileña',
          brand: {
            '@type': 'Brand',
            name: STORE_CONFIG.name,
          },
          offers: {
            '@type': 'Offer',
            url: `${baseUrl}/#coleccion`,
            priceCurrency: 'EUR',
            price: product.price.toFixed(2),
            availability: product.inStock
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            itemCondition: 'https://schema.org/NewCondition',
            areaServed: ['Tenerife', 'Islas Canarias', 'España', 'Europa'],
          },
        },
      })),
    };

    const scriptId = 'tenerife-beach-products-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(itemListSchema);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) existing.remove();
    };
  }, []);

  return null;
}
