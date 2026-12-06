import { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  GALLERY_ITEMS,
  INITIAL_TESTIMONIALS,
  type MenuItem,
  type PageId,
  type Testimonial,
} from './data/restaurantData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { AboutPage } from './components/AboutPage';
import { MenuPage } from './components/MenuPage';
import { GalleryPage } from './components/GalleryPage';
import { ReviewsPage } from './components/ReviewsPage';
import { BookingPage } from './components/BookingPage';
import { ContactPage } from './components/ContactPage';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import { LightboxModal } from './components/LightboxModal';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Royal Family Restaurant | Family Dining in Patna, Bihar',
  about: 'About Us | Royal Family Restaurant, Patna',
  menu: 'Menu & Prices | Royal Family Restaurant, Patna',
  gallery: 'Photo Gallery | Royal Family Restaurant, Patna',
  reviews: 'Customer Reviews | Royal Family Restaurant, Patna',
  booking: 'Book a Table | Royal Family Restaurant, Patna',
  contact: 'Contact & Directions | Royal Family Restaurant, Patna',
};

function parseHashToPage(): PageId {
  const raw = window.location.hash.replace('#', '').trim() as PageId;
  if (raw && raw in PAGE_TITLES) return raw;
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => parseHashToPage());
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
    const handleHashChange = () => {
      setActivePage(parseHashToPage());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activePage]);

  const navigateTo = (page: PageId) => {
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    setToastMessage(`${item.name} added to order tray`);
    window.setTimeout(() => {
      setToastMessage((current) =>
        current === `${item.name} added to order tray` ? null : current
      );
    }, 2400);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddReview = (review: Testimonial) => {
    setTestimonials((prev) => [review, ...prev]);
  };

  const totalCartItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalCartValue = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#0F0B08] text-[#F6F0E6]">
      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onAddToCart={handleAddToCart}
            onOpenLightbox={(index) => setLightboxIndex(index)}
            testimonials={testimonials}
          />
        )}
        {activePage === 'about' && (
          <AboutPage onNavigate={navigateTo} onAddToCart={handleAddToCart} />
        )}
        {activePage === 'menu' && (
          <MenuPage
            cart={cart}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
          />
        )}
        {activePage === 'gallery' && (
          <GalleryPage onOpenLightbox={(index) => setLightboxIndex(index)} />
        )}
        {activePage === 'reviews' && (
          <ReviewsPage
            testimonials={testimonials}
            onAddReview={handleAddReview}
          />
        )}
        {activePage === 'booking' && <BookingPage />}
        {activePage === 'contact' && <ContactPage />}
      </main>

      <Footer onNavigate={navigateTo} />

      {/* Floating Cart Button (only visible when items are in cart) */}
      {totalCartItems > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          aria-label={`Open order tray with ${totalCartItems} items`}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#C99E46] px-5 py-3 text-sm font-semibold text-[#0F0B08] shadow-2xl hover:bg-[#D8B05B] transition-colors cursor-pointer"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span className="tabular-nums">
            Tray ({totalCartItems}) · ₹{totalCartValue}
          </span>
        </button>
      )}

      {/* Subtle Add-to-Cart Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 rounded-full border border-[#C99E46]/40 bg-[#1A130E] px-4 py-2.5 text-xs font-medium text-[#F6F0E6] shadow-xl"
        >
          {toastMessage}
        </div>
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <LightboxModal
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}
