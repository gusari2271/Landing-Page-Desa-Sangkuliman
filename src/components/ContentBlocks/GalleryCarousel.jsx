import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import ImageWithFallback from './ImageWithFallback';

export default function GalleryCarousel({
  images = [
    "/images/pemukiman-1990/coverpemukiman.webp",
    "/images/pemukiman-1990/1.webp",
    "/images/pemukiman-1990/2.webp",
    "/images/pemukiman-1990/3.webp",
  ],
  caption = "",
  title,
  className = "",
  photoFit = "cover",
  photoPosition = "center",
  photoZoom = 1,
}) {
  const { isEn } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef(null);

  const effectiveTitle = title || (isEn ? 'Photo Gallery' : 'Galeri Foto Eksplorasi');
  const total = images ? images.length : 0;

  const handlePrev = () => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    if (total === 0) return;
    setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Keyboard navigation & Escape key to close fullscreen
  useEffect(() => {
    if (total === 0) return;
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
      } else if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
      } else if (e.key === 'Escape') {
        setLightboxOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [total]);

  // Lock body scroll when fullscreen lightbox is active
  useEffect(() => {
    if (lightboxOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [lightboxOpen]);

  if (!images || images.length === 0) return null;

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX;

    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className={`max-w-5xl mx-auto py-10 sm:py-16 px-4 sm:px-6 lg:px-8 ${className}`}>
      
      {/* Header */}
      <div className="text-center mb-8">
        <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-gold-600 block mb-1">
          {isEn ? 'PHOTO GALLERY' : 'DOKUMENTASI FOTO'}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-950">
          {effectiveTitle}
        </h3>
        <p className="text-xs text-stone-500 font-light mt-1">
          {isEn
            ? 'Use the arrow buttons or swipe the screen to see more photos.'
            : 'Gunakan tombol panah atau geser di layar untuk melihat dokumentasi lainnya.'}
        </p>
      </div>

      {/* Carousel Container */}
      <div
        className="relative rounded-3xl overflow-hidden shadow-card border border-stone-200 bg-forest-950 group select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative h-72 sm:h-96 md:h-[480px] w-full flex items-center justify-center overflow-hidden bg-forest-950">
          {/* Ambient blurred backdrop so any ratio photo looks beautiful */}
          {images && images[currentIndex] && (
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                src={images[currentIndex]}
                alt=""
                className="w-full h-full object-cover filter blur-3xl opacity-30 scale-110"
              />
            </div>
          )}

          <ImageWithFallback
            key={images[currentIndex]}
            src={images[currentIndex]}
            alt={`${effectiveTitle} - ${isEn ? 'Photo' : 'Foto'} ${currentIndex + 1}`}
            priority={true}
            className={`w-full h-full transition-all duration-500 relative z-10 cursor-pointer ${
              photoFit === 'contain' ? 'object-contain object-center' : 'object-cover'
            }`}
            containerClassName="w-full h-full"
            objectPosition={photoPosition || "center"}
            scale={photoZoom && photoZoom >= 0.8 ? photoZoom : 1}
            onClick={() => setLightboxOpen(true)}
          />

          {/* Overlay info */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold">
              {currentIndex + 1} / {total}
            </span>
            <button
              onClick={() => setLightboxOpen(true)}
              aria-label={isEn ? 'Open Fullscreen Photo' : 'Buka Foto Layar Penuh'}
              className="p-2 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Prev & Next Navigation Buttons */}
        {total > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label={isEn ? 'Previous Photo' : 'Foto Sebelumnya'}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-forest-950 flex items-center justify-center shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 z-10"
            >
              <ChevronLeft className="w-6 h-6 -ml-0.5" />
            </button>
            <button
              onClick={handleNext}
              aria-label={isEn ? 'Next Photo' : 'Foto Selanjutnya'}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-forest-950 flex items-center justify-center shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-110 active:scale-95 z-10"
            >
              <ChevronRight className="w-6 h-6 -mr-0.5" />
            </button>
          </>
        )}

        {/* Dot Indicators */}
        {total > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                aria-label={isEn ? `View Photo ${idx + 1}` : `Lihat Foto ${idx + 1}`}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentIndex
                    ? 'w-6 h-2 bg-gold-400'
                    : 'w-2 h-2 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {caption && (
        <p className="text-xs text-stone-500 font-light mt-3 text-center italic max-w-2xl mx-auto">
          {caption}
        </p>
      )}

      {/* Lightbox Fullscreen Modal */}
      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-6 backdrop-blur-xl animate-fadeIn select-none"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={isEn ? 'Fullscreen Gallery View' : 'Tampilan Layar Penuh Galeri'}
          >
            {/* Tombol Tutup (X) Layar Penuh */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(false);
              }}
              aria-label={isEn ? 'Close Fullscreen' : 'Tutup Layar Penuh'}
              title={isEn ? 'Close (ESC)' : 'Tutup (ESC)'}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-stone-900/80 hover:bg-forest-900 border border-white/30 text-white shadow-2xl backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer group"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:rotate-90 transition-transform duration-200" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide pr-1">
                {isEn ? 'Close' : 'Tutup'}
              </span>
            </button>

            {/* Lightbox Prev & Next */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label={isEn ? 'Previous Photo' : 'Foto Sebelumnya'}
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-stone-900/70 hover:bg-forest-900/90 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 shadow-xl cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 -ml-0.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label={isEn ? 'Next Photo' : 'Foto Selanjutnya'}
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-stone-900/70 hover:bg-forest-900/90 border border-white/20 text-white flex items-center justify-center backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95 shadow-xl cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 -mr-0.5" />
                </button>
              </>
            )}

            {/* Main Content Area */}
            <div
              className="max-w-5xl max-h-[85vh] w-full flex flex-col items-center justify-center relative z-20 pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative max-h-[78vh] flex items-center justify-center">
                <ImageWithFallback
                  key={`lightbox-${images[currentIndex]}`}
                  src={images[currentIndex]}
                  alt={`${effectiveTitle} - ${isEn ? 'Fullscreen' : 'Layar Penuh'} ${currentIndex + 1}`}
                  className="max-h-[78vh] max-w-full w-auto object-contain rounded-2xl shadow-2xl"
                />
              </div>

              {/* Bottom Caption & Counter Indicator */}
              <div className="mt-3.5 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center px-4">
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-stone-200 text-xs font-medium border border-white/15">
                  {isEn
                    ? `Photo ${currentIndex + 1} of ${total}`
                    : `Foto ${currentIndex + 1} dari ${total}`}
                </span>
                {caption && (
                  <p className="text-xs text-stone-300 font-light max-w-xl truncate sm:whitespace-normal">
                    {caption}
                  </p>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}

    </div>
  );
}
