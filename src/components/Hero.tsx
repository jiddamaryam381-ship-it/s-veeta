import { ArrowRight, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { buildWhatsAppUrl, DEALERSHIP } from '../data/dealership';

interface HeroProps {
  onExploreCars: () => void;
}

export function Hero({ onExploreCars }: HeroProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hello S Veeta Cars, I would like to explore your available vehicles or discuss a swap/purchase.'
  );

  return (
    <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-end pb-14 sm:pb-20 pt-24 overflow-hidden bg-[#070708]">
      {/* Full-bleed genuine S Veeta Cars Katsina photograph */}
      <div className="absolute inset-0">
        <img
          src="/images/vehicles/glk350-2014/4.jpg"
          alt="2014 Mercedes-Benz GLK 350 available at S Veeta Cars in Katsina State, Nigeria"
          className="w-full h-full object-cover object-center scale-[1.01]"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Measured multi-stop obsidian scrim for >= 4.5:1 WCAG contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070708]/95 via-[#070708]/75 to-[#070708]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/35 to-[#070708]/50"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#D4AF37] mb-4">
            Katsina State · Northern Nigeria · Nationwide Deals
          </p>

          <h1 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-semibold leading-[1.06] tracking-tight text-[#F5F5F7] text-balance">
            DRIVE YOUR DREAM. OWN YOUR STYLE.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#D4D4D8] leading-relaxed max-w-xl">
            Discover exceptional vehicles with S Veeta Cars. Find the right car for your
            lifestyle, taste and budget.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreCars}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>EXPLORE OUR CARS</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#F5F5F7] border border-white/25 bg-[#070708]/60 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>CHAT WITH US</span>
            </a>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A1A1AA]">
            <span>{DEALERSHIP.tagline}</span>
            <span aria-hidden="true">·</span>
            <span>{DEALERSHIP.secondaryTagline}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-[#F5F5F7]">{DEALERSHIP.phoneDisplay}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
