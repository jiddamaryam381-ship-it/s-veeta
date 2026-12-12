import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  MessageCircle,
  Phone,
  Repeat,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, DEALERSHIP, formatNaira } from '../data/dealership';
import { Vehicle } from '../types/vehicle';
import { VehicleCard } from './VehicleCard';
import { VehicleImage } from './VehicleImage';

interface VehicleDetailPageProps {
  vehicle: Vehicle;
  allVehicles: Vehicle[];
  onBack: () => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export function VehicleDetailPage({
  vehicle,
  allVehicles,
  onBack,
  onSelectVehicle,
}: VehicleDetailPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [vehicle.id]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % vehicle.images.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, vehicle.images.length]);

  const currentImage = vehicle.images[activeIndex] || vehicle.images[0];
  const priceText = formatNaira(vehicle.priceNaira, vehicle.priceNote);

  const buyWhatsApp = buildWhatsAppUrl(
    `Hello S Veeta Cars, I am interested in purchasing the ${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.trim}) listed at ${priceText} in ${vehicle.location}. Please share inspection details.`
  );

  const swapWhatsApp = buildWhatsAppUrl(
    `Hello S Veeta Cars, I would like to propose a vehicle swap for the ${vehicle.year} ${vehicle.make} ${vehicle.model} (${priceText}) in ${vehicle.location}.`
  );

  const similarVehicles = allVehicles
    .filter((v) => v.id !== vehicle.id && v.status === 'Available')
    .sort((a, b) => {
      const aScore = (a.make === vehicle.make ? 2 : 0) + (a.location === vehicle.location ? 1 : 0);
      const bScore = (b.make === vehicle.make ? 2 : 0) + (b.location === vehicle.location ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 3);

  const specs: { label: string; value: string }[] = [
    { label: 'Make', value: vehicle.make },
    { label: 'Model', value: `${vehicle.model} (${vehicle.trim})` },
    { label: 'Model Year', value: String(vehicle.year) },
    { label: 'Condition', value: vehicle.conditionBadge },
    { label: 'Transmission', value: vehicle.transmission },
    { label: 'Exterior Colour', value: vehicle.color },
    { label: 'Location', value: vehicle.location },
    { label: 'Availability', value: vehicle.status },
    ...(vehicle.engine ? [{ label: 'Engine', value: vehicle.engine }] : []),
    ...(vehicle.mileage ? [{ label: 'Verified Mileage', value: vehicle.mileage }] : []),
    { label: 'Listed Date', value: vehicle.postedLabel },
  ];

  return (
    <section className="py-10 sm:py-16 bg-[#070708]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#A1A1AA] hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Inventory</span>
          </button>

          <a
            href={vehicle.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-[#D4AF37] transition-colors"
          >
            <span>View Original TikTok Listing</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Main 2-Column PDP Layout */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Interactive Gallery */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] bg-[#111114] border border-white/[0.08] overflow-hidden">
              {currentImage && (
                <VehicleImage
                  src={currentImage.url}
                  alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} — ${currentImage.caption}`}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              )}

              {vehicle.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#070708]/75 text-[#F5F5F7] border border-white/15 hover:border-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % vehicle.images.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#070708]/75 text-[#F5F5F7] border border-white/15 hover:border-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <button
                type="button"
                aria-label="Open fullscreen gallery"
                onClick={() => setLightboxOpen(true)}
                className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#070708]/80 text-[#F5F5F7] border border-white/15 hover:border-[#D4AF37] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zoom</span>
              </button>

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs bg-[#070708]/80 px-3 py-2 border border-white/10">
                <span className="text-[#F5F5F7] truncate">
                  {currentImage?.caption || `${vehicle.make} ${vehicle.model}`}
                </span>
                <span className="font-mono-tabular text-[#D4AF37] ml-3 shrink-0">
                  {activeIndex + 1} / {vehicle.images.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            {vehicle.images.length > 1 && (
              <div className="mt-4 grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                {vehicle.images.map((img, idx) => (
                  <button
                    key={img.url + idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View ${img.caption}`}
                    className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                      idx === activeIndex
                        ? 'border-[#D4AF37] opacity-100'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <VehicleImage
                      src={img.url}
                      alt={img.caption}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Description & Highlights */}
            <div className="mt-10 p-6 sm:p-8 bg-[#111114] border border-white/[0.08]">
              <h2 className="font-display text-2xl font-semibold text-[#F5F5F7]">
                Vehicle Overview
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                {vehicle.summary}
              </p>

              <h3 className="mt-6 text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                Verified Highlights
              </h3>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {vehicle.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#F5F5F7]/90"
                  >
                    <Check
                      className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Sticky Purchase & Specifications Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div className="p-6 sm:p-8 bg-[#111114] border border-white/[0.08]">
              <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                <span className="text-[#D4AF37] font-medium">
                  {vehicle.conditionBadge}
                </span>
                <span
                  className={`font-semibold uppercase tracking-wider ${
                    vehicle.status === 'Available'
                      ? 'text-[#F5F5F7]'
                      : 'text-[#E2C56B]'
                  }`}
                >
                  {vehicle.status}
                </span>
              </div>

              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F5F5F7] leading-tight">
                {vehicle.year} {vehicle.make} {vehicle.model}
              </h1>
              <p className="mt-1 text-sm text-[#A1A1AA]">
                {vehicle.trim} · {vehicle.location}
              </p>

              <div className="mt-6 pt-6 border-t border-white/[0.08]">
                <span className="text-xs uppercase tracking-widest text-[#A1A1AA]">
                  Asking Price
                </span>
                <p className="mt-1 font-mono-tabular text-3xl font-semibold text-[#F5F5F7]">
                  {priceText}
                </p>
                {vehicle.priceNaira !== null && vehicle.priceNote && (
                  <p className="mt-1 text-xs text-[#D4AF37]">{vehicle.priceNote}</p>
                )}
              </div>

              {/* Primary Conversion CTAs */}
              <div className="mt-6 space-y-3">
                <a
                  href={buyWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${DEALERSHIP.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-white/20 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call {DEALERSHIP.phoneRaw}</span>
                  </a>
                  <a
                    href={swapWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-wider uppercase border border-white/20 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Propose Swap</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Verified Specifications Table */}
            <div className="p-6 sm:p-8 bg-[#111114] border border-white/[0.08]">
              <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37] mb-4">
                Verified Specifications
              </h2>
              <dl className="divide-y divide-white/[0.06]">
                {specs.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-[#A1A1AA]">{row.label}</dt>
                    <dd className="text-[#F5F5F7] font-medium text-right tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* Similar Available Vehicles */}
        {similarVehicles.length > 0 && (
          <div className="mt-20 pt-12 border-t border-white/[0.08]">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
              Similar Available Vehicles
            </h2>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {similarVehicles.map((sim) => (
                <VehicleCard
                  key={sim.id}
                  vehicle={sim}
                  onSelect={onSelectVehicle}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && currentImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vehicle photo gallery"
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center text-[#F5F5F7] border border-white/20 hover:border-[#D4AF37] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative max-w-5xl w-full max-h-[82vh] flex items-center justify-center">
            <img
              src={currentImage.url}
              alt={currentImage.caption}
              className="max-h-[80vh] max-w-full object-contain"
              referrerPolicy="no-referrer"
            />
            {vehicle.images.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + vehicle.images.length) % vehicle.images.length
                    )
                  }
                  className="absolute left-2 w-11 h-11 flex items-center justify-center bg-black/70 text-white border border-white/20 hover:border-[#D4AF37] cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() =>
                    setActiveIndex((prev) => (prev + 1) % vehicle.images.length)
                  }
                  className="absolute right-2 w-11 h-11 flex items-center justify-center bg-black/70 text-white border border-white/20 hover:border-[#D4AF37] cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>
          <p className="mt-4 text-xs sm:text-sm text-[#A1A1AA]">
            {currentImage.caption} · {activeIndex + 1} of {vehicle.images.length}
          </p>
        </div>
      )}
    </section>
  );
}
