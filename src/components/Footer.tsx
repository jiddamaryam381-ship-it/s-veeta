import { ExternalLink, MapPin, MessageCircle, Phone, Settings } from 'lucide-react';
import { buildWhatsAppUrl, DEALERSHIP } from '../data/dealership';
import { PageRoute } from '../types/vehicle';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  onOpenAdmin: () => void;
}

export function Footer({ onNavigate, onOpenAdmin }: FooterProps) {
  const whatsappHref = buildWhatsAppUrl(
    'Hello S Veeta Cars, I would like to enquire about your vehicles.'
  );

  return (
    <footer className="bg-[#050506] border-t border-white/[0.08] text-[#A1A1AA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div>
            <p className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F5F5F7]">
              {DEALERSHIP.name}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {DEALERSHIP.tagline}. Foreign-used (Belgium standard) and clean Nigerian-used
              vehicles across Katsina, Kaduna, Kano, Abuja, and nationwide.
            </p>
            <p className="mt-4 text-xs tracking-wider uppercase text-[#D4AF37]">
              {DEALERSHIP.secondaryTagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F5F5F7] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('inventory')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Browse Cars
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'why-choose-us')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F5F5F7] mb-4">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`tel:${DEALERSHIP.phoneRaw}`}
                  className="font-mono-tabular hover:text-[#F5F5F7] transition-colors"
                >
                  {DEALERSHIP.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5F5F7] transition-colors"
                >
                  WhatsApp Direct ({DEALERSHIP.phoneRaw})
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{DEALERSHIP.primaryLocation} · Northern Nigeria</span>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F5F5F7] mb-4">
              Official Channels
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={DEALERSHIP.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
                >
                  <span>TikTok ({DEALERSHIP.handle})</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
                >
                  <span>WhatsApp Business Desk</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]/80 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <Settings className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Dealership Inventory Manager</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]/75">
          <p>© {new Date().getFullYear()} S Veeta Cars. Katsina State, Nigeria.</p>
          <p>All vehicles subject to physical inspection & availability confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
