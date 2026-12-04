import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'sync' | 'async' | 'auto';
  width?: number;
  height?: number;
  ambientMotion?: boolean;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  loading = 'eager',
  fetchPriority,
  decoding = 'async',
  width,
  height,
  ambientMotion = true,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B1324] border border-[#1E2E4E] text-[#CBD5E1] p-6 text-center ${className}`}
      >
        <ImageIcon className="w-7 h-7 mb-3 text-[#CBD5E1]" aria-hidden="true" />
        <span className="text-sm font-medium text-[#E4E4E7]">{title ?? alt}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className={`w-full h-full ${ambientMotion ? 'animate-image-kenburns' : ''}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={decoding}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      </div>
      {ambientMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/16 to-transparent animate-image-sheen"
        />
      )}
    </div>
  );
}
