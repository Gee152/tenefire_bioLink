import React, { useState, useEffect, lazy, Suspense } from 'react';
import { CartProvider } from './context/CartContext';
import StoreHeader from './components/store/StoreHeader';
import StoreHero from './components/store/StoreHero';
import StoreTrustBar from './components/store/StoreTrustBar';
import StoreCategories from './components/store/StoreCategories';
import ProductShowcase from './components/store/ProductShowcase';
import StoreFloatingWhatsApp from './components/store/StoreFloatingWhatsApp';
import StoreStructuredData from './components/store/StoreStructuredData';
import { ArrowUp } from 'lucide-react';

const StoreTestimonials = lazy(() => import('./components/store/StoreTestimonials'));
const StoreVipNewsletter = lazy(() => import('./components/store/StoreVipNewsletter'));
const StoreVideoShowcase = lazy(() => import('./components/store/StoreVideoShowcase'));
const StoreFooter = lazy(() => import('./components/store/StoreFooter'));
const CartDrawer = lazy(() => import('./components/store/CartDrawer'));
const StoreBioLink = lazy(() => import('./components/store/StoreBioLink'));

const isBioLinkRoute = () => {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  const pageParam = new URLSearchParams(window.location.search).get('page')?.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  return (
    path.endsWith('/biolink') ||
    path.endsWith('/links') ||
    path.endsWith('/bio') ||
    pageParam === 'biolink' ||
    pageParam === 'links' ||
    pageParam === 'bio' ||
    hash === '#biolink'
  );
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState('edicion-limitada');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isBioLinkView, setIsBioLinkView] = useState(isBioLinkRoute);

  useEffect(() => {
    const handleRouteChange = () => {
      setIsBioLinkView(isBioLinkRoute());
    };
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  const navigateToStore = () => {
    const cleanPath = window.location.pathname.replace(/\/(biolink|links|bio)\/?$/i, '/') || './';
    window.history.pushState({}, '', cleanPath);
    setIsBioLinkView(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Observer de alta performance para animações de rolagem (SlideDown para textos e Cards dinâmicos)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const observeElements = () => {
      const targets = document.querySelectorAll(
        '.reveal-slidedown:not(.is-visible), .reveal-card:not(.is-visible), .scroll-reveal:not(.is-visible)'
      );
      targets.forEach((el) => observer.observe(el));
    };

    observeElements();

    // Re-observa caso novos componentes/cards sejam montados dinamicamente
    const mutationObserver = new MutationObserver(observeElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToCollection = () => {
    const el = document.getElementById('coleccion');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <CartProvider>
      <StoreStructuredData />
      {isBioLinkView ? (
        <Suspense fallback={null}>
          <StoreBioLink onNavigateToStore={navigateToStore} />
        </Suspense>
      ) : (
      <div className="min-h-screen bg-[#FBF9F5] text-[#062B21] flex flex-col font-sans selection:bg-[#C59D5F] selection:text-[#042921] relative">
        {/* 1. Barra de Anúncio e Navegação Principal */}
        <StoreHeader
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        {/* 2. Hero Section com Imagem de Alto Impacto */}
        <StoreHero onViewCollection={scrollToCollection} />

        {/* 3. Barra de Confiança com os 4 Pilares de Valor */}
        <StoreTrustBar />

        {/* 4. Grid de Categorias Visuais (Bikinis, Vestidos, Conjuntos, Accesorios) */}
        <StoreCategories onSelectCategory={setActiveCategory} />

        {/* 5. Vitrine de Produtos com Filtros, Seletor de Talla e Quick View Modal */}
        <ProductShowcase
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />

        <Suspense fallback={null}>
          {/* 6. Prova Social e Depoimentos de Clientas Reais */}
          <StoreTestimonials />

          {/* 7. Captura de E-mail para Novedades */}
          <StoreVipNewsletter />

          {/* 7b. Sessão de Vídeos da Coleção */}
          <StoreVideoShowcase />

          {/* 8. Rodapé Institucional com Narrativa Artesanal */}
          <StoreFooter onSelectCategory={setActiveCategory} />

          {/* 9. Carrinho Lateral (Slide-over Drawer) com Checkout WhatsApp */}
          <CartDrawer />
        </Suspense>

        {/* 10. Botão Flutuante de Suporte via WhatsApp */}
        <StoreFloatingWhatsApp />

        {/* Botão Flutuante para Voltar ao Topo */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 z-40 bg-[#0B3E2F] hover:bg-[#C59D5F] text-[#E5C378] hover:text-[#042921] p-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer flex items-center justify-center border border-[#C59D5F]/50 animate-fadeIn"
            aria-label="Volver arriba"
            title="Volver arriba"
          >
            <ArrowUp size={18} />
          </button>
        )}
      </div>
      )}
    </CartProvider>
  );
}
