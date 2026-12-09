import React, { useEffect } from 'react';
import { X } from 'lucide-react';

/**
 * Full-screen image preview modal with backdrop click and Escape-key dismissal.
 */
const GalleryLightbox = ({ imageSrc, alt = 'Full View', caption = '', onClose }) => {
  useEffect(() => {
    if (!imageSrc) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [imageSrc, onClose]);

  if (!imageSrc) return null;

  return (
    <div
      className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 transition-all duration-300"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={caption || alt}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="absolute top-4 right-4 md:top-8 md:right-8 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all z-10"
      >
        <X className="w-8 h-8 md:w-10 md:h-10" />
      </button>

      <div
        className="relative max-w-5xl w-full flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={imageSrc}
          alt={alt}
          className="max-h-[85vh] md:max-h-[88vh] w-auto max-w-full rounded-lg shadow-2xl object-contain"
        />
        {caption && (
          <p className="mt-4 text-sm md:text-base font-medium text-white/90 text-center">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
};

export default GalleryLightbox;
