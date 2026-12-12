import { useState } from 'react';
import { Car } from 'lucide-react';

interface VehicleImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function VehicleImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
}: VehicleImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#141418] via-[#0C0C0E] to-[#181610] text-[#A1A1AA] p-6 text-center"
      >
        <Car className="w-8 h-8 text-[#D4AF37]/70 mb-2" strokeWidth={1.5} />
        <span className="text-xs tracking-wider uppercase text-[#A1A1AA]/80">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
