import { ArrowRight, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, DEALERSHIP } from '../data/dealership';
import { VehicleImage } from './VehicleImage';

interface AboutPageProps {
  onBrowseCars: () => void;
  onContact: () => void;
}

export function AboutPage({ onBrowseCars, onContact }: AboutPageProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hello S Veeta Cars, I would like to learn more about your showroom and available vehicles.'
  );

  return (
    <section className="py-12 sm:py-20 bg-[#070708]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl pb-10 border-b border-white/[0.08]">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
            About The Dealership
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5F5F7] text-balance">
            S Veeta Cars — Katsina’s Trusted Hub for Inspected Vehicles.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
            Operating out of Katsina State with active inventory across Northern Nigeria
            and nationwide deals, S Veeta Cars is built around one straightforward promise:
            buy from us at ease.
          </p>
        </div>

        {/* Who We Are + Showroom Visuals */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="aspect-[3/4] bg-[#111114] border border-white/[0.08] overflow-hidden">
              <VehicleImage
                src={DEALERSHIP.showroomImage}
                alt="S Veeta Cars dealership building in Katsina State"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="aspect-[3/4] bg-[#111114] border border-white/[0.08] overflow-hidden">
              <VehicleImage
                src={DEALERSHIP.avatarImage}
                alt="S Veeta Cars official Mercedes-Benz C-Class profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
                  Who We Are
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  S Veeta Cars ({DEALERSHIP.handle}) is a Nigerian automotive dealership
                  headquartered in Katsina State, connecting buyers across Katsina,
                  Kaduna, Kano, Abuja, and nationwide with clean, verified vehicles.
                  With over {DEALERSHIP.stats.followers} followers on TikTok and active
                  listings on NigeriaCarMart, our brand stands on real photography,
                  honest descriptions, and direct human communication.
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
                  What We Offer
                </h2>
                <ul className="mt-3 space-y-3 text-sm sm:text-base text-[#A1A1AA]">
                  <li>
                    <strong className="text-[#F5F5F7] font-medium">
                      We Sell • Buy • Swap:
                    </strong>{' '}
                    Foreign-used (Belgium standard) and neatly used vehicles from brands
                    including Mercedes-Benz, BMW, Acura, and Kia, plus flexible trade-in
                    car swaps.
                  </li>
                  <li>
                    <strong className="text-[#F5F5F7] font-medium">
                      Customer-First Inspection:
                    </strong>{' '}
                    Every listing showcases real exterior, interior, engine, and odometer
                    details so you inspect with confidence before paying.
                  </li>
                  <li>
                    <strong className="text-[#F5F5F7] font-medium">
                      Veeta Driving School:
                    </strong>{' '}
                    Beyond vehicle sales, S Veeta operates driver training in Katsina
                    State to help new drivers take the wheel safely.
                  </li>
                </ul>
              </div>
            </div>

            <div className="p-6 bg-[#111114] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Primary Location</span>
                </p>
                <p className="mt-1 text-sm text-[#F5F5F7]">
                  {DEALERSHIP.addressNotes}
                </p>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  Active Stock Across: {DEALERSHIP.serviceRegions.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Approach & Values */}
        <div className="mt-16 pt-12 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#111114] border border-white/[0.08]">
            <p className="text-xs font-mono-tabular text-[#D4AF37]">01.</p>
            <h3 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
              Direct Transparency
            </h3>
            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
              No stock photos or vague promises. Every vehicle comes with real photos
              from Katsina, Kaduna, Kano, or Abuja and clear condition notes.
            </p>
          </div>
          <div className="p-6 bg-[#111114] border border-white/[0.08]">
            <p className="text-xs font-mono-tabular text-[#D4AF37]">02.</p>
            <h3 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
              Fair Trade-In & Swaps
            </h3>
            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
              Looking to upgrade? S Veeta Cars buys, sells, and swaps vehicles so
              you can step into your next car smoothly.
            </p>
          </div>
          <div className="p-6 bg-[#111114] border border-white/[0.08]">
            <p className="text-xs font-mono-tabular text-[#D4AF37]">03.</p>
            <h3 className="mt-2 text-lg font-semibold text-[#F5F5F7]">
              Direct Dealership Line
            </h3>
            <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
              Speak directly with the dealership on{' '}
              <span className="font-mono-tabular text-[#F5F5F7]">
                {DEALERSHIP.phoneDisplay}
              </span>{' '}
              to book a viewing or request video walkthroughs.
            </p>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-14 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onBrowseCars}
            className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors cursor-pointer"
          >
            <span>Explore Available Cars</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase border border-white/20 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onContact}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            <span>Contact & Location</span>
          </button>
          <a
            href={DEALERSHIP.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-3.5 text-xs font-medium text-[#D4AF37] hover:text-[#E2C56B] transition-colors ml-auto"
          >
            <span>TikTok {DEALERSHIP.handle}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
