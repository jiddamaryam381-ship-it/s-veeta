import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, formatNaira } from '../data/dealership';
import { Vehicle } from '../types/vehicle';
import { VehicleImage } from './VehicleImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  const coverImage = vehicle.images[0]?.url || '';
  const priceText = formatNaira(vehicle.priceNaira, vehicle.priceNote);
  const whatsappHref = buildWhatsAppUrl(
    `Hello S Veeta Cars, I am interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model} (${priceText}) in ${vehicle.location}. Is it still available for inspection?`
  );

  return (
    <article className="group flex flex-col bg-[#111114] border border-white/[0.08] hover:border-[#D4AF37]/40 transition-all duration-200 hover:-translate-y-0.5">
      {/* Vehicle Photograph */}
      <button
        type="button"
        onClick={() => onSelect(vehicle)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0C] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <VehicleImage
          src={coverImage}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim} for sale in ${vehicle.location} by S Veeta Cars`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070708]/80 via-[#070708]/25 to-transparent pointer-events-none"
        />

        {/* Single discreet status label on sold items or photo count indicator */}
        {vehicle.status === 'Sold' ? (
          <span className="absolute top-3 left-3 px-2.5 py-1 text-[11px] font-semibold tracking-widest uppercase bg-[#070708]/90 text-[#E2C56B] border border-[#D4AF37]/40">
            Sold
          </span>
        ) : (
          <span className="absolute bottom-3 right-3 text-[11px] font-medium tracking-wide text-[#F5F5F7]/90 bg-[#070708]/75 px-2 py-0.5">
            {vehicle.images.length} {vehicle.images.length === 1 ? 'Photo' : 'Photos'}
          </span>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        {/* Unboxed metadata line */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#A1A1AA]">
          <span className="text-[#D4AF37] font-medium">{vehicle.condition}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.year}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.transmission}</span>
          <span aria-hidden="true">·</span>
          <span>{vehicle.location}</span>
        </div>

        {/* Title */}
        <h3 className="mt-2.5 text-lg font-semibold text-[#F5F5F7] tracking-tight leading-snug">
          <button
            type="button"
            onClick={() => onSelect(vehicle)}
            className="text-left hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            {vehicle.year} {vehicle.make} {vehicle.model}
          </button>
        </h3>
        <p className="mt-0.5 text-xs text-[#A1A1AA] truncate">
          {vehicle.trim}
          {vehicle.mileage ? ` · ${vehicle.mileage}` : ''}
        </p>

        {/* Price */}
        <div className="mt-4 pt-4 border-t border-white/[0.06] flex items-baseline justify-between gap-2">
          <div>
            <span className="font-mono-tabular text-xl font-semibold text-[#F5F5F7]">
              {priceText}
            </span>
            {vehicle.priceNaira !== null && vehicle.priceNote && (
              <span className="block text-[11px] text-[#A1A1AA] mt-0.5">
                {vehicle.priceNote}
              </span>
            )}
          </div>
          <span className="text-[11px] text-[#A1A1AA] whitespace-nowrap">
            {vehicle.status}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(vehicle)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold tracking-wide text-[#F5F5F7] border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold tracking-wide bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
