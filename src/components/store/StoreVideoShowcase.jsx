import React, { useState, useRef, useEffect } from 'react';

const VIDEOS = [
  { id: 'curvy-2', src: './videos/curvy-brasilena-2.mp4', overlayText: 'Colección CURVY' },
  { id: 'festival-5', src: './videos/festival-5.mp4', overlayText: 'Colección resort festiva' },
  { id: 'festival-1', src: './videos/festival-1.mp4', overlayText: '' },
];

export default function StoreVideoShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showOverlay, setShowOverlay] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return undefined;
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }

    const currentVideo = VIDEOS[currentIndex];
    if (currentVideo.overlayText) {
      setShowOverlay(true);
      const timer = setTimeout(() => {
        setShowOverlay(false);
      }, 15000);
      return () => clearTimeout(timer);
    }

    setShowOverlay(false);
    return undefined;
  }, [currentIndex, isInView]);

  const handleEnded = () => {
    setCurrentIndex((prev) => (prev + 1) % VIDEOS.length);
  };

  return (
    <section
      id="videos"
      ref={sectionRef}
      className="py-12 sm:py-16 bg-[#042921] text-[#FBF9F5] border-b border-[#C59D5F]/20 relative overflow-hidden"
    >
      <div className="max-w-md sm:max-w-lg mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C59D5F]/35 bg-black aspect-[9/16] max-h-[75vh] mx-auto">
          <video
            ref={videoRef}
            src={isInView ? VIDEOS[currentIndex].src : undefined}
            preload={isInView ? 'metadata' : 'none'}
            muted
            playsInline
            autoPlay={isInView}
            onEnded={handleEnded}
            className="w-full h-full object-cover"
          />

          {/* Texto sobreposto durante 15s (posicionado mais abaixo e fonte menor) */}
          {showOverlay && VIDEOS[currentIndex].overlayText && (
            <div className="absolute inset-0 pointer-events-none flex items-end justify-center pb-12 px-6 bg-gradient-to-t from-black/50 via-transparent to-transparent animate-fadeIn">
              <h2
                className="text-white text-2xl sm:text-3xl font-normal text-center leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]"
                style={{ fontFamily: "'Brittany Signature', 'Allura', cursive" }}
              >
                {VIDEOS[currentIndex].overlayText}
              </h2>
            </div>
          )}

          {/* Indicadores de progresso dos 3 vídeos */}
          <div className="absolute bottom-3 inset-x-4 flex items-center justify-center gap-1.5 z-10">
            {VIDEOS.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                aria-label={`Ver vídeo ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex
                    ? 'w-7 bg-[#E5C378]'
                    : 'w-2.5 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
