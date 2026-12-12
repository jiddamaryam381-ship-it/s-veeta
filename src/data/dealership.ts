export const DEALERSHIP = {
  name: 'S VEETA CARS',
  shortName: 'S Veeta Cars',
  handle: '@s_veeta_cars_',
  tagline: 'We Sell • Buy • Swap',
  secondaryTagline: 'Buy From Us At Ease',
  mottos: 'Drive Your Dream Car',
  phoneDisplay: '091-1707-3677',
  phoneRaw: '09117073677',
  phoneInternational: '+234 911 707 3677',
  whatsappNumber: '2349117073677',
  primaryLocation: 'Katsina State, Nigeria',
  addressNotes: 'Gidan Dawa & Opposite Barhim Estate (Bayan NYSC Camp), Katsina State',
  serviceRegions: ['Katsina State', 'Kaduna', 'Kano State', 'Abuja', 'Nationwide Delivery'],
  tiktokUrl: 'https://www.tiktok.com/@s_veeta_cars_',
  stats: {
    followers: '24.7K+',
    likes: '149K+',
    posts: '276+',
  },
  showroomImage: '/images/brand/brand_flyer.jpg',
  avatarImage: '/images/brand/avatar.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encoded}`;
}

export function formatNaira(amount: number | null, note?: string): string {
  if (amount === null) {
    return note || 'Price on Enquiry';
  }
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}
