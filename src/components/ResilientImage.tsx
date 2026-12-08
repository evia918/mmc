import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-surface-container text-on-surface-variant p-4"
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-10 h-10 text-primary/60"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 22c0-4 3-7 3-11M32 22c0-4 3-7 3-11M46 22c0-4 3-7 3-11" />
          <path d="M10 30c0 12.15 9.85 22 22 22s22-9.85 22-22H10z" />
          <path d="M22 52h20" />
        </svg>
        <span className="text-body-sm text-center text-on-surface-variant">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-surface-container">
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-surface-container animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
