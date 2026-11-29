import React from 'react';
import { RESTAURANT_IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { RestaurantImage } from './RestaurantImage';
import { Reveal } from './Reveal';

export const PhotoBreakSection: React.FC = () => {
  return (
    <section
      aria-labelledby="food-gallery-heading"
      className="bg-[#0a0a0a] text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-12">
        <Reveal className="mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b6a16d] mb-2">
            {RESTAURANT_INFO.name}
          </p>
          <h2
            id="food-gallery-heading"
            className="font-display uppercase text-3xl sm:text-4xl tracking-wide"
          >
            Sabores de Puebla
          </h2>
        </Reveal>
        {RESTAURANT_IMAGES.gallery.map((image) => (
          <Reveal key={image.src} className="max-w-4xl mx-auto">
            <div className="aspect-[16/9] overflow-hidden bg-[#23201b]">
              <RestaurantImage
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
