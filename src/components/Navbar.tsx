import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT_INFO, type PageId } from '../data/restaurantData';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#C99E46]/20 bg-[#0F0B08]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#F6F0E6] whitespace-nowrap shrink-0 hover:text-[#C99E46] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99E46] cursor-pointer"
        >
          {RESTAURANT_INFO.name}
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#CBBBA6]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C99E46] ${
                  isActive
                    ? 'text-[#F6F0E6]'
                    : 'text-[#CBBBA6] hover:text-[#F6F0E6]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#C99E46] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('booking')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#C99E46] px-5 py-2.5 text-sm font-semibold text-[#0F0B08] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#D8B05B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99E46] cursor-pointer"
          >
            Book a Table
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#C99E46]/30 text-[#F6F0E6] lg:hidden hover:bg-[#1A130E] transition-colors focus-visible:outline-2 focus-visible:outline-[#C99E46] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#C99E46]/20 bg-[#140F0B] px-4 py-4 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#241A13] text-[#C99E46]'
                      : 'text-[#F6F0E6] hover:bg-[#1A130E]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs text-[#C99E46]">Current</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLinkClick('booking')}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-full bg-[#C99E46] px-5 py-3 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
            >
              Book a Table
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
