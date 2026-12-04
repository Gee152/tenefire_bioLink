import React, { useState, useRef, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';

const VIDEOS = [
  { id: 'curvy-2', src: './videos/curvy-brasilena-2.mp4', label: 'Colección Curvy Brasileña' },
  { id: 'festival-5', src: './videos/festival-5.mp4', label: 'Festival' },
  { id: 'festival-1', src: './videos/festival-1.mp4', label: 'Nueva Colección' },
  { id: 'festival-1', src: './videos/festival-1.mp4', label: 'Nueva Colección' }
];

export default function StoreVideoShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showEndTitle, setShowEndTitle] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!showEndTitle && videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  }, [currentIndex, showEndTitle]);

  const handleEnded = () => {
    if (currentIndex < VIDEOS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowEndTitle(true);
    }
  };

  const handleReplay = () => {
    setShowEndTitle(false);
    setCurrentIndex(0);
  };

  return (
    <section
      id="videos"
      className="py-12 sm:py-16 bg-[#042921] text-[#FBF9F5] border-b border-[#C59D5F]/20 relative overflow-hidden"
    >
      <div className="max-w-md sm:max-w-lg mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C59D5F]/35 bg-black aspect-[9/16] max-h-[75vh] mx-auto">
          <video
            ref={videoRef}
            src={VIDEOS[currentIndex].src}
            muted
            playsInline
            autoPlay
            onEnded={handleEnded}
            className="w-full h-full object-cover"
          />

          {/* Overlay final ao término do último vídeo */}
          {showEndTitle && (
            <div className="absolute inset-0 bg-[#042921]/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6 animate-fadeIn">
              <h2
                className="text-white text-5xl sm:text-6xl font-normal leading-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)]"
                style={{ fontFamily: "'Brittany Signature', 'Allura', cursive" }}
              >
                Nueva Colección
              </h2>
              <button
                type="button"
                onClick={handleReplay}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C59D5F] to-[#DFC082] text-[#042921] font-display text-xs font-bold uppercase tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <RotateCcw size={14} />
                <span>Ver de nuevo</span>
              </button>
            </div>
          )}

          {/* Indicadores de progresso dos 3 vídeos */}
          <div className="absolute bottom-3 inset-x-4 flex items-center justify-center gap-1.5 z-10">
            {VIDEOS.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                aria-label={`Ver vídeo ${idx + 1}`}
                onClick={() => {
                  setShowEndTitle(false);
                  setCurrentIndex(idx);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === currentIndex && !showEndTitle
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
