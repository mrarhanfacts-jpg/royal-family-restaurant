import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { RESTAURANT_INFO, type PageId } from '../data/restaurantData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#C99E46]/20 bg-[#0A0705] text-[#CBBBA6]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#F6F0E6]">
              {RESTAURANT_INFO.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#CBBBA6]">
              Warm North Indian family dining in Patna, Bihar. Thoughtfully prepared curries,
              tandoor breads, and signature biryanis served in an inviting setting.
            </p>
            <p className="text-xs text-[#9E8B74]">
              Patna, Bihar · Dine-In &amp; Family Reservations
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-[#F6F0E6]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'menu', label: 'Full Menu' },
                  { id: 'gallery', label: 'Photo Gallery' },
                  { id: 'reviews', label: 'Guest Reviews' },
                  { id: 'booking', label: 'Book a Table' },
                  { id: 'contact', label: 'Contact & Directions' },
                ] as { id: PageId; label: string }[]
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-left text-[#CBBBA6] hover:text-[#C99E46] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Hours */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold tracking-wide text-[#F6F0E6]">
              Location &amp; Hours
            </h3>
            <div className="flex items-start gap-2.5 pt-1">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
              <div>
                <p className="text-[#F6F0E6]">{RESTAURANT_INFO.address}</p>
                <p className="mt-0.5 text-xs text-[#9E8B74]">
                  {RESTAURANT_INFO.addressPlaceholderNote}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
              <p>{RESTAURANT_INFO.hours}</p>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3 text-sm">
            <h3 className="text-sm font-semibold tracking-wide text-[#F6F0E6]">
              Contact Desk
            </h3>
            <div className="flex items-center gap-2.5 pt-1">
              <Phone className="h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="text-[#F6F0E6] hover:text-[#C99E46] transition-colors"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                className="text-[#F6F0E6] hover:text-[#C99E46] transition-colors"
              >
                {RESTAURANT_INFO.email}
              </a>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center justify-center rounded-full border border-[#C99E46]/60 px-4 py-2 text-xs font-semibold text-[#F6F0E6] hover:bg-[#C99E46] hover:text-[#0F0B08] transition-colors cursor-pointer"
              >
                Reserve a Family Table
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#C99E46]/15 pt-8 text-xs text-[#9E8B74] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {RESTAURANT_INFO.name}, Patna, Bihar. Sample
            business details &amp; menu pricing shown for preview.
          </p>
          <p>All menu prices in Indian Rupees (₹)</p>
        </div>
      </div>
    </footer>
  );
}
