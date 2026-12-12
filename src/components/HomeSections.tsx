import { ArrowRight, ExternalLink, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, DEALERSHIP, formatNaira } from '../data/dealership';
import { SOCIAL_GALLERY } from '../data/vehicles';
import { Vehicle } from '../types/vehicle';
import { VehicleCard } from './VehicleCard';
import { VehicleImage } from './VehicleImage';

interface HomeSectionsProps {
  vehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
  onBrowseAll: () => void;
}

export function HomeSections({
  vehicles,
  onSelectVehicle,
  onBrowseAll,
}: HomeSectionsProps) {
  const availableVehicles = vehicles.filter((v) => v.status === 'Available');
  const featuredVehicles = availableVehicles.filter((v) => v.featured).slice(0, 6);
  const latestArrivals = [...availableVehicles]
    .sort((a, b) => b.postedDate.localeCompare(a.postedDate))
    .slice(0, 4);

  const pillars = [
    {
      num: '01',
      title: 'We Sell, Buy & Swap',
      body: 'Seamless direct purchases, cash sales, and vehicle trade-in swaps designed around your budget and next upgrade.',
    },
    {
      num: '02',
      title: 'Belgium-Standard & Inspected Stock',
      body: 'Every foreign-used and clean Nigerian-used vehicle is presented with transparent interior, exterior, and engine details.',
    },
    {
      num: '03',
      title: 'Katsina Showroom & Nationwide Deals',
      body: 'Rooted in Katsina State with verified vehicles available across Kaduna, Kano, Abuja, and nationwide delivery coordination.',
    },
    {
      num: '04',
      title: 'Buy From Us At Ease',
      body: 'Direct phone and WhatsApp communication on 09117073677 — plus driver training through Veeta Driving School in Katsina.',
    },
  ];

  const ctaWhatsApp = buildWhatsAppUrl(
    'Hello S Veeta Cars, I am ready to find my next car. Please share your latest available stock.'
  );

  return (
    <>
      {/* 1. Featured Inventory */}
      <section className="py-16 sm:py-24 bg-[#070708]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                Curated Collection
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F5F5F7] text-balance">
                Featured Inventory
              </h2>
            </div>
            <button
              type="button"
              onClick={onBrowseAll}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#D4AF37] hover:text-[#E2C56B] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>View All {availableVehicles.length} Available Cars</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSelect={onSelectVehicle}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Why Choose S Veeta Cars */}
      <section
        id="why-choose-us"
        className="py-16 sm:py-24 bg-[#0C0C0E] border-y border-white/[0.06]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Narrative & Real Showroom Image */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                  The Dealership Standard
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F5F5F7] text-balance">
                  Why Choose S Veeta Cars?
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Built on straightforward transactions across Northern Nigeria, S Veeta
                  Cars connects serious buyers with inspected Mercedes-Benz, BMW, Acura,
                  and Kia vehicles—backed by real photographs and direct communication.
                </p>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-[#111114]">
                <VehicleImage
                  src={DEALERSHIP.showroomImage}
                  alt="S Veeta Cars official showroom in Katsina State, Nigeria"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#070708]/90 via-[#070708]/35 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5F5F7]">
                  <span className="font-medium tracking-wide">
                    S Veeta Cars · Katsina State
                  </span>
                  <span className="text-[#D4AF37] font-mono-tabular">
                    {DEALERSHIP.phoneDisplay}
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Numbered Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar) => (
                <div
                  key={pillar.num}
                  className="p-6 sm:p-8 bg-[#111114] border border-white/[0.08] flex flex-col justify-between"
                >
                  <div>
                    <span className="font-mono-tabular text-xs font-medium tracking-[0.2em] text-[#D4AF37]">
                      {pillar.num}.
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-[#F5F5F7]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Latest Arrivals */}
      <section className="py-16 sm:py-24 bg-[#070708]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/[0.08]">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                Recently Posted Stock
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F5F5F7] text-balance">
                Latest Arrivals
              </h2>
            </div>
            <p className="text-xs text-[#A1A1AA]">
              Verified updates from {DEALERSHIP.handle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {latestArrivals.map((vehicle) => {
              const priceText = formatNaira(vehicle.priceNaira, vehicle.priceNote);
              return (
                <article
                  key={vehicle.id}
                  onClick={() => onSelectVehicle(vehicle)}
                  className="group grid grid-cols-1 sm:grid-cols-12 bg-[#111114] border border-white/[0.08] hover:border-[#D4AF37]/45 transition-colors cursor-pointer overflow-hidden"
                >
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden bg-[#0A0A0C]">
                    <VehicleImage
                      src={vehicle.images[0]?.url || ''}
                      alt={`${vehicle.year} ${vehicle.make} ${vehicle.model} posted ${vehicle.postedLabel}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                        <span className="text-[#D4AF37] font-medium">
                          Posted {vehicle.postedLabel}
                        </span>
                        <span>{vehicle.location}</span>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold text-[#F5F5F7] group-hover:text-[#D4AF37] transition-colors">
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </h3>
                      <p className="mt-1 text-xs text-[#A1A1AA]">
                        {vehicle.conditionBadge}
                        {vehicle.mileage ? ` · ${vehicle.mileage}` : ''}
                      </p>
                      <p className="mt-3 text-sm text-[#A1A1AA] line-clamp-2 leading-relaxed">
                        {vehicle.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                      <span className="font-mono-tabular text-base font-semibold text-[#F5F5F7]">
                        {priceText}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D4AF37]">
                        Inspect <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Social Media Gallery */}
      <section className="py-16 sm:py-24 bg-[#0C0C0E] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                Official Showcase · {DEALERSHIP.stats.followers} Followers
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F5F5F7] text-balance">
                From Our Social Showroom
              </h2>
            </div>
            <a
              href={DEALERSHIP.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase border border-[#D4AF37]/60 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#070708] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Follow {DEALERSHIP.handle}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {SOCIAL_GALLERY.map((item) => (
              <a
                key={item.id}
                href={item.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-[#111114] border border-white/[0.08]"
              >
                <VehicleImage
                  src={item.imageUrl}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070708]/95 via-[#070708]/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[11px] font-medium text-[#D4AF37]">
                    {item.dateLabel}
                    {item.location ? ` · ${item.location}` : ''}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-[#F5F5F7] line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final Conversion CTA */}
      <section className="py-20 sm:py-28 bg-[#070708]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4AF37]">
            S Veeta Cars · Katsina & Nationwide
          </p>
          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-semibold text-[#F5F5F7] leading-tight text-balance">
            YOUR DREAM CAR IS CLOSER THAN YOU THINK.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto">
            Browse our verified inventory or message us directly on WhatsApp to arrange
            a physical inspection or vehicle swap.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onBrowseAll}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>FIND YOUR NEXT CAR</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={ctaWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase border border-white/20 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
