import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
}

export function ImageWithFallback({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackClassName = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-dark-olive via-[#2d362e] to-deep-charcoal flex flex-col items-center justify-center p-6 text-center ${fallbackClassName}`}
      >
        <Flame className="w-8 h-8 text-terracotta/80 mb-2" aria-hidden="true" />
        <span className="font-headline text-body-md text-on-dark-olive/90 max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={() => setHasError(true)}
      className={`block ${className}`}
    />
  );
}
