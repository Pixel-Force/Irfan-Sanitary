import { useState } from 'react';
import { ArchitecturalCardArt } from './ArchitecturalCardArt';
import type { ArtVariant } from '../data/showroom';

interface ShowroomImageProps {
  src?: string;
  alt: string;
  fallbackVariant: ArtVariant;
  fallbackLabel?: string;
  objectPosition?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function ShowroomImage({
  src,
  alt,
  fallbackVariant,
  fallbackLabel,
  objectPosition = 'center center',
  className = '',
  loading = 'lazy',
}: ShowroomImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <ArchitecturalCardArt
        variant={fallbackVariant}
        label={fallbackLabel}
        className={className}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
