import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, DEALERSHIP } from '../data/dealership';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Buy a Vehicle');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const directWhatsApp = buildWhatsAppUrl(
    'Hello S Veeta Cars, I would like to schedule a vehicle inspection or make an enquiry.'
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone number, and enquiry details.');
      return;
    }
    setSubmitted(true);
  };

  const formWhatsAppUrl = buildWhatsAppUrl(
    `Hello S Veeta Cars,\nName: ${name || 'Prospective Buyer'}\nPhone: ${phone || 'Not provided'}\nEnquiry Type: ${interest}\nMessage: ${message || 'I would like to enquire about your vehicles.'}`
  );

  return (
    <section className="py-12 sm:py-20 bg-[#070708]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl pb-10 border-b border-white/[0.08]">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
            Direct Dealership Desk
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#F5F5F7]">
            Contact S Veeta Cars
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
            Reach us directly by phone or WhatsApp to book an inspection in Katsina,
            Kaduna, Kano, or Abuja, or to discuss buying, selling, or swapping a vehicle.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left: Verified Contact Cards & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 bg-[#111114] border border-white/[0.08] space-y-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                  Phone & WhatsApp
                </p>
                <a
                  href={`tel:${DEALERSHIP.phoneRaw}`}
                  className="mt-2 inline-flex items-center gap-2.5 text-xl font-mono-tabular font-semibold text-[#F5F5F7] hover:text-[#D4AF37] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#D4AF37]" aria-hidden="true" />
                  <span>{DEALERSHIP.phoneDisplay}</span>
                </a>
                <p className="mt-1 text-xs text-[#A1A1AA]">
                  International format: {DEALERSHIP.phoneInternational}
                </p>
              </div>

              <div className="pt-5 border-t border-white/[0.06]">
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                </a>
              </div>

              <div className="pt-5 border-t border-white/[0.06]">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37]">
                  Showroom & Service Coverage
                </p>
                <div className="mt-2.5 flex items-start gap-2.5 text-sm text-[#F5F5F7]">
                  <MapPin
                    className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <p>{DEALERSHIP.addressNotes}</p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Northern Nigeria & Nationwide Deals (Katsina, Kaduna, Kano, Abuja)
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.06]">
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D4AF37] mb-3">
                  Official Social Channels
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={DEALERSHIP.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-white/15 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>TikTok ({DEALERSHIP.handle})</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={directWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-white/15 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <span>WhatsApp Desk</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Google Maps Embed — Katsina State, Nigeria */}
            <div className="bg-[#111114] border border-white/[0.08] overflow-hidden">
              <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between text-xs">
                <span className="text-[#F5F5F7] font-medium">
                  Katsina State, Nigeria
                </span>
                <a
                  href="https://maps.google.com/?q=Katsina,Nigeria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D4AF37] hover:underline"
                >
                  Open in Google Maps
                </a>
              </div>
              <iframe
                title="S Veeta Cars Katsina State Location Map"
                src="https://maps.google.com/maps?q=Katsina,Nigeria&t=&z=12&ie=UTF8&iwloc=&output=embed"
                className="w-full h-56 border-0 grayscale contrast-125 opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Enquiry / Car Swap Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 bg-[#111114] border border-white/[0.08]">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F5F7]">
                Send an Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Tell us which vehicle you would like to inspect, or share details of a
                car you wish to sell or swap.
              </p>

              {submitted ? (
                <div className="mt-8 p-6 bg-[#070708] border border-[#D4AF37]/40 space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#D4AF37] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-[#F5F5F7]">
                        Enquiry Prepared for {name}
                      </h3>
                      <p className="mt-1 text-sm text-[#A1A1AA]">
                        For the fastest response from S Veeta Cars, tap below to send
                        your enquiry directly into our WhatsApp desk ({DEALERSHIP.phoneDisplay}).
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={formWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                      className="px-5 py-3 text-xs font-medium text-[#A1A1AA] border border-white/15 hover:text-[#F5F5F7] cursor-pointer"
                    >
                      New Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  {error && (
                    <div
                      role="alert"
                      className="p-3.5 text-xs text-red-200 bg-red-950/50 border border-red-500/40"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-2"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0803 000 0000"
                        className="w-full px-4 py-3 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-2"
                    >
                      Enquiry Type
                    </label>
                    <select
                      id="contact-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Buy a Vehicle">Buy a Vehicle</option>
                      <option value="Book Physical Inspection">
                        Book Physical Inspection
                      </option>
                      <option value="Swap / Trade-In Vehicle">
                        Swap / Trade-In Vehicle
                      </option>
                      <option value="Sell My Car to S Veeta">
                        Sell My Car to S Veeta
                      </option>
                      <option value="Veeta Driving School Enquiry">
                        Veeta Driving School Enquiry
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-wider text-[#A1A1AA] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify the vehicle model, your preferred city (Katsina, Kaduna, Kano, Abuja), or details of a vehicle you want to swap..."
                      className="w-full px-4 py-3 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] placeholder:text-[#A1A1AA]/50 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Enquiry</span>
                    </button>

                    <a
                      href={formWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase border border-white/20 text-[#F5F5F7] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Direct WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
