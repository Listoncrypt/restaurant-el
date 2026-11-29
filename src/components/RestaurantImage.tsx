import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface RestaurantImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  hoverZoom?: boolean;
}

export const RestaurantImage: React.FC<RestaurantImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  hoverZoom = true,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#23201b] text-[#b6a16d] p-6 text-center ${containerClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="w-8 h-8 mb-2 opacity-75" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wider uppercase opacity-80 max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`${className} ${
        hoverZoom
          ? 'transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.035] will-change-transform'
          : ''
      }`}
    />
  );
};
