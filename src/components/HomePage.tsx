import {
  ArrowRight,
  Clock,
  MapPin,
  Phone,
  Plus,
  Star,
  Navigation,
  MessageCircle,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  IMAGES,
  MENU_ITEMS,
  RESTAURANT_INFO,
  SPECIALTIES,
  SPECIAL_OFFERS,
  type MenuItem,
  type PageId,
  type Testimonial,
} from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (item: MenuItem) => void;
  onOpenLightbox: (index: number) => void;
  testimonials: Testimonial[];
}

export function HomePage({
  onNavigate,
  onAddToCart,
  onOpenLightbox,
  testimonials,
}: HomePageProps) {
  const popularDishes = MENU_ITEMS.filter((item) => item.highlight).slice(0, 6);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative min-h-[82vh] flex items-center overflow-hidden bg-[#0F0B08]">
        <img
          src={IMAGES.heroFeast}
          alt="Warm family dining spread at Royal Family Restaurant in Patna"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0806]/92 via-[#0B0806]/75 to-[#0B0806]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F0B08] via-transparent to-black/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wider text-[#C99E46]">
              Patna, Bihar · Family Dining · Daily 11:00 AM – 11:00 PM
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#F6F0E6] text-balance sm:text-6xl lg:text-[64px]">
              Experience the Taste of Royal Dining
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#E2D6C5] sm:text-lg">
              Delicious Food, Beautiful Moments, and Unforgettable Experiences.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex items-center gap-2 rounded-full bg-[#C99E46] px-7 py-3.5 text-sm font-semibold text-[#0F0B08] transition-colors duration-200 hover:bg-[#D8B05B] whitespace-nowrap cursor-pointer"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('booking')}
                className="inline-flex items-center gap-2 rounded-full border border-[#F6F0E6]/35 bg-[#0F0B08]/55 px-7 py-3.5 text-sm font-semibold text-[#F6F0E6] backdrop-blur-md transition-colors duration-200 hover:border-[#C99E46] hover:text-[#C99E46] whitespace-nowrap cursor-pointer"
              >
                Book a Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome to Royal Family Restaurant */}
      <section className="bg-[#140F0B] py-20 lg:py-24 border-b border-[#C99E46]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#C99E46]/20">
                <ResilientImage
                  src={IMAGES.diningInterior}
                  alt="Spacious walnut and cream dining room at Royal Family Restaurant in Patna"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-6 lg:col-span-6 lg:pl-6">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Welcome to Royal Family Restaurant
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#F6F0E6] text-balance sm:text-4xl lg:text-5xl">
                A Warm Table Crafted for Patna Families
              </h2>
              <p className="text-base leading-relaxed text-[#CBBBA6]">
                Whether you are gathering for a Sunday family lunch, an intimate dinner for two,
                or a relaxed evening with friends, our dining room pairs timeless North Indian
                recipes with unhurried hospitality.
              </p>
              <p className="text-base leading-relaxed text-[#CBBBA6]">
                From charcoal-seared Paneer Tikka and slow-simmered copper handi curries to
                fragrant earthen-pot biryani, every plate is cooked fresh to order using balanced
                whole spices and wholesome ingredients.
              </p>
              <div className="grid grid-cols-2 gap-6 border-t border-[#C99E46]/20 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-3xl font-semibold text-[#C99E46] tabular-nums">
                    11 AM – 11 PM
                  </p>
                  <p className="mt-1 text-xs text-[#CBBBA6]">Open Every Day</p>
                </div>
                <div>
                  <p className="font-display text-3xl font-semibold text-[#C99E46] tabular-nums">
                    6 Courses
                  </p>
                  <p className="mt-1 text-xs text-[#CBBBA6]">Starters to Desserts</p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-display text-3xl font-semibold text-[#C99E46]">
                    Patna
                  </p>
                  <p className="mt-1 text-xs text-[#CBBBA6]">Family Dining Hall</p>
                </div>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#C99E46] hover:text-[#D8B05B] transition-colors cursor-pointer"
                >
                  <span>Read Our Story &amp; Culinary Philosophy</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Specialties */}
      <section className="bg-[#0F0B08] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
              Our Specialties
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#F6F0E6] text-balance sm:text-4xl">
              Crafted with Care in Every Course
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SPECIALTIES.map((spec) => (
              <article
                key={spec.index}
                className="flex flex-col justify-between rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-7 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="space-y-4">
                  <span className="font-display text-3xl font-semibold text-[#C99E46] tabular-nums">
                    {spec.index}.
                  </span>
                  <h3 className="font-display text-2xl font-semibold text-[#F6F0E6]">
                    {spec.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#CBBBA6]">
                    {spec.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Popular Dishes */}
      <section className="bg-[#140F0B] py-20 lg:py-24 border-y border-[#C99E46]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Popular Dishes
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#F6F0E6] text-balance sm:text-4xl">
                Guest Favorites &amp; Chef’s Recommendations
              </h2>
              <p className="text-sm text-[#CBBBA6]">
                Sample INR pricing shown below — explore all 17 dishes across six categories on
                our full menu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#C99E46]/50 px-5 py-2.5 text-sm font-semibold text-[#F6F0E6] hover:bg-[#C99E46] hover:text-[#0F0B08] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>View Full Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularDishes.map((dish) => (
              <article
                key={dish.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={dish.image}
                    alt={dish.imageAlt || dish.name}
                    title={dish.name}
                    motif={dish.motif}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#CBBBA6]">
                      <span>
                        {dish.category} · {dish.dietary}
                        {dish.highlight ? ` · ${dish.highlight}` : ''}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-semibold text-[#F6F0E6]">
                        {dish.name}
                      </h3>
                      <span className="text-lg font-semibold text-[#C99E46] tabular-nums shrink-0">
                        ₹{dish.price}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#CBBBA6]">
                      {dish.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddToCart(dish)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C99E46]/40 bg-[#241A13] px-4 py-2.5 text-sm font-semibold text-[#F6F0E6] hover:bg-[#C99E46] hover:text-[#0F0B08] transition-colors cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us? (Warm Cream Editorial Band) */}
      <section className="bg-[#F6F0E6] py-20 lg:py-24 text-[#1A130E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-[#8C6621]">
                Why Choose Us
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[#1A130E] text-balance sm:text-4xl lg:text-5xl">
                Designed Around Comfort, Hygiene, and Honest Flavors
              </h2>
              <p className="text-base leading-relaxed text-[#4E3D2F]">
                We focus on the details that turn a regular meal out in Patna into a relaxed
                evening everyone at the table enjoys.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
              {[
                {
                  title: 'Fresh Daily Kitchen Prep',
                  text: 'Vegetables, paneer, and spice blends are prepared fresh each morning without artificial food colors.',
                },
                {
                  title: 'Spacious Family Seating',
                  text: 'Comfortable cushioned booths and group tables suited for elders, children, couples, and student outings.',
                },
                {
                  title: 'Customizable Spice Levels',
                  text: 'Mild, medium, or classic Patna spice preparation on request so every generation eats happily.',
                },
                {
                  title: 'Transparent Value Pricing',
                  text: 'Generous shareable portions priced clearly in INR with zero hidden surprises.',
                },
              ].map((reason) => (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-[#1A130E]/12 bg-[#FDFBF7] p-6 space-y-2"
                >
                  <h3 className="font-display text-2xl font-semibold text-[#1A130E]">
                    {reason.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4E3D2F]">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials Preview */}
      <section className="bg-[#0F0B08] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Guest Reflections · Demo Preview
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#F6F0E6] text-balance sm:text-4xl">
                Moments Shared at Our Tables
              </h2>
              <p className="text-sm text-[#CBBBA6]">
                Sample placeholder testimonials shown below until verified guest reviews are added.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="inline-flex items-center gap-2 self-start rounded-full border border-[#C99E46]/50 px-5 py-2.5 text-sm font-semibold text-[#F6F0E6] hover:bg-[#C99E46] hover:text-[#0F0B08] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Share Your Experience</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.slice(0, 4).map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-6 space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-[#C99E46]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating ? 'fill-[#C99E46] text-[#C99E46]' : 'text-[#524335]'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-[#E2D6C5]">
                    “{review.comment}”
                  </p>
                </div>
                <div className="border-t border-[#C99E46]/15 pt-4">
                  <p className="font-medium text-sm text-[#F6F0E6]">{review.name}</p>
                  <p className="mt-0.5 text-xs text-[#9E8B74]">
                    {review.occasion} · {review.date}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Restaurant Gallery Preview */}
      <section className="bg-[#140F0B] py-20 lg:py-24 border-t border-[#C99E46]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Gallery Preview
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#F6F0E6] sm:text-4xl">
                Inside the Dining Room &amp; Kitchen
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="inline-flex items-center gap-2 self-start text-sm font-semibold text-[#C99E46] hover:text-[#D8B05B] transition-colors cursor-pointer"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_ITEMS.slice(0, 4).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#C99E46]/20 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C99E46]"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[11px] text-[#C99E46]">{item.category}</p>
                  <p className="font-display text-xl font-semibold text-[#F6F0E6]">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Special Offers */}
      <section className="bg-[#0F0B08] py-20 lg:py-24 border-t border-[#C99E46]/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
              Special Offers
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#F6F0E6] sm:text-4xl">
              Curated Family Combos &amp; Celebration Seating
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SPECIAL_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="flex flex-col justify-between rounded-2xl border border-[#C99E46]/25 bg-gradient-to-br from-[#1E1610] to-[#130D09] p-8 space-y-6"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#C99E46]">{offer.timing}</p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F6F0E6]">
                    {offer.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#CBBBA6]">
                    {offer.summary}
                  </p>
                  <p className="text-xs text-[#9E8B74]">{offer.terms}</p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('booking')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C99E46] px-5 py-2.5 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
                  >
                    <span>Book for Family</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Location & Contact Strip */}
      <section className="bg-[#1A130E] py-16 border-t border-[#C99E46]/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Visit Us in Patna
              </p>
              <h2 className="font-display text-3xl font-semibold text-[#F6F0E6] sm:text-4xl">
                Ready to Dine with Us Tonight?
              </h2>
              <div className="grid grid-cols-1 gap-4 pt-3 text-sm text-[#CBBBA6] sm:grid-cols-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                  <div>
                    <p className="text-[#F6F0E6]">{RESTAURANT_INFO.address}</p>
                    <p className="text-xs text-[#9E8B74]">
                      {RESTAURANT_INFO.addressPlaceholderNote}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C99E46]" aria-hidden="true" />
                  <p className="text-[#F6F0E6]">{RESTAURANT_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-[#C99E46]/45 px-5 py-3 text-sm font-semibold text-[#F6F0E6] hover:bg-[#241A13] transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#C99E46]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encodeURIComponent(
                  'Hello Royal Family Restaurant, I would like to inquire about a table in Patna.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#C99E46]/45 px-5 py-3 text-sm font-semibold text-[#F6F0E6] hover:bg-[#241A13] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#C99E46]" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={RESTAURANT_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C99E46] px-5 py-3 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
