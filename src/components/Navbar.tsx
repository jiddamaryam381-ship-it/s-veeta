import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, DEALERSHIP } from '../data/dealership';
import { PageRoute } from '../types/vehicle';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; route: PageRoute; sectionId?: string }[] = [
    { label: 'Home', route: 'home' },
    { label: 'Browse Cars', route: 'inventory' },
    { label: 'About Us', route: 'about' },
    { label: 'Why Choose Us', route: 'home', sectionId: 'why-choose-us' },
    { label: 'Contact', route: 'contact' },
  ];

  const handleLinkClick = (route: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const whatsappHref = buildWhatsAppUrl(
    'Hello S Veeta Cars, I visited your website and would like to enquire about your available vehicles.'
  );

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070708]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single line, clean typography) */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F5F5F7] hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          {DEALERSHIP.name}
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive =
              !item.sectionId &&
              (currentRoute === item.route ||
                (currentRoute === 'vehicle' && item.route === 'inventory'));
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.route, item.sectionId)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'text-[#D4AF37]'
                    : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F5F7] border border-white/10 hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B0B0D] border-t border-white/[0.08]">
          <nav aria-label="Mobile Navigation" className="px-4 py-4 flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = !item.sectionId && currentRoute === item.route;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleLinkClick(item.route, item.sectionId)}
                  className={`w-full text-left px-3 py-3 text-base font-medium border-b border-white/[0.05] transition-colors cursor-pointer ${
                    isActive ? 'text-[#D4AF37]' : 'text-[#F5F5F7] hover:text-[#D4AF37]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3.5 text-sm font-semibold tracking-wider uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp · {DEALERSHIP.phoneDisplay}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
