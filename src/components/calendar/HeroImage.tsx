'use client';

import React, { useState, useEffect } from 'react';
import { getMonth, format } from 'date-fns';
import { MONTH_IMAGES } from '../../utils/constants';

interface HeroImageProps {
  currentMonth: Date;
}

// Seasonal fallback gradients if the image fails to load or is unavailable
const FALLBACK_GRADIENTS: Record<number, string> = {
  0:  'linear-gradient(135deg, #1e3a5f 0%, #4a7fa5 100%)', // Jan – icy blue
  1:  'linear-gradient(135deg, #5c2d7a 0%, #e07fb0 100%)', // Feb – violet rose
  2:  'linear-gradient(135deg, #2d6a4f 0%, #95d5b2 100%)', // Mar – spring green
  3:  'linear-gradient(135deg, #457b9d 0%, #a8dadc 100%)', // Apr – sky blue
  4:  'linear-gradient(135deg, #386641 0%, #90be6d 100%)', // May – meadow green
  5:  'linear-gradient(135deg, #f4a261 0%, #e76f51 100%)', // Jun – warm coral
  6:  'linear-gradient(135deg, #0077b6 0%, #90e0ef 100%)', // Jul – ocean blue
  7:  'linear-gradient(135deg, #e9c46a 0%, #f4a261 100%)', // Aug – sandy gold
  8:  'linear-gradient(135deg, #bc6c25 0%, #dda15e 100%)', // Sep – autumn amber
  9:  'linear-gradient(135deg, #7f4f24 0%, #c47c2b 100%)', // Oct – burnt orange
  10: 'linear-gradient(135deg, #3d405b 0%, #81b29a 100%)', // Nov – muted sage
  11: 'linear-gradient(135deg, #023e8a 0%, #caf0f8 100%)', // Dec – winter frost
};

export const HeroImage: React.FC<HeroImageProps> = ({ currentMonth }) => {
  const monthIndex = getMonth(currentMonth);
  const imageUrl = MONTH_IMAGES[monthIndex];
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Reset error/loaded state when month changes so the new image can try loading
  useEffect(() => {
    setLoaded(false);
    setHasError(false);
  }, [imageUrl]);

  const fallback = FALLBACK_GRADIENTS[monthIndex];
  const monthLabel = format(currentMonth, 'MMMM');

  return (
    <div
      className="relative w-full h-48 md:h-auto md:w-80 overflow-hidden flex-shrink-0"
      style={{ background: fallback }}
    >
      {/* Actual image — crossfades in once loaded, hidden on error */}
      {!hasError && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={imageUrl}
          src={imageUrl}
          alt={`${monthLabel} scenery`}
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: loaded ? 1 : 0 }}
        />
      )}

      {/* Overlay gradient for legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

      {/* Month label at bottom for context */}
      <div className="absolute bottom-4 left-4">
        <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">
          {format(currentMonth, 'yyyy')}
        </p>
        <h2 className="text-white text-2xl font-extrabold tracking-tight leading-tight">
          {monthLabel}
        </h2>
      </div>
    </div>
  );
};
