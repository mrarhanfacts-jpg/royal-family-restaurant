import { ArrowRight, Plus } from 'lucide-react';
import {
  IMAGES,
  MENU_ITEMS,
  type MenuItem,
  type PageId,
} from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (item: MenuItem) => void;
}

export function AboutPage({ onNavigate, onAddToCart }: AboutPageProps) {
  const chefRecommendations = MENU_ITEMS.filter(
    (item) => item.highlight === "Chef's Special"
  );

  return (
    <div className="bg-[#0F0B08] text-[#F6F0E6]">
      {/* Page Header */}
      <section className="border-b border-[#C99E46]/20 bg-[#140F0B] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
              About Us · Patna, Bihar
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-balance sm:text-5xl lg:text-6xl">
              Hospitality Rooted in Warmth &amp; Shared Family Tables
            </h1>
            <p className="text-base leading-relaxed text-[#CBBBA6] sm:text-lg">
              Royal Family Restaurant is crafted as a welcoming gathering space in Patna where
              families, couples, students, and working professionals come together over freshly
              prepared North Indian cuisine.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story & Introduction */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#C99E46]/20">
                <ResilientImage
                  src={IMAGES.heroFeast}
                  alt="Families enjoying North Indian dinner together at Royal Family Restaurant"
                  className="h-full w-full"
                />
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-5 lg:col-span-6 lg:pl-4">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Our Story
              </p>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Built Around Unhurried Dining
              </h2>
              <p className="text-base leading-relaxed text-[#CBBBA6]">
                In a busy city like Patna, finding a calm, well-lit dining room where three
                generations can sit comfortably and enjoy consistently prepared food matters deeply.
                Royal Family Restaurant brings together refined dark-wood interiors, attentive
                service, and classic recipes made for sharing.
              </p>
              <p className="text-base leading-relaxed text-[#CBBBA6]">
                Rather than rushing tables, our kitchen focuses on balanced flavors—slow-simmered
                gravies, fragrant basmati rice, and crisp tandoor breads served piping hot at the
                center of the table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision + Food Philosophy */}
      <section className="border-y border-[#C99E46]/15 bg-[#140F0B] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <article className="rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-7 space-y-3">
              <p className="text-xs font-semibold text-[#C99E46]">01. Mission</p>
              <h3 className="font-display text-2xl font-semibold">
                Memorable Meals for Every Guest
              </h3>
              <p className="text-sm leading-relaxed text-[#CBBBA6]">
                To serve clean, thoughtfully spiced, and generously portioned dishes in an
                atmosphere where every guest feels genuinely looked after from arrival to dessert.
              </p>
            </article>

            <article className="rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-7 space-y-3">
              <p className="text-xs font-semibold text-[#C99E46]">02. Vision</p>
              <h3 className="font-display text-2xl font-semibold">
                A Trusted Patna Tradition
              </h3>
              <p className="text-sm leading-relaxed text-[#CBBBA6]">
                To grow into a cherished neighborhood dining room in Patna known for consistent
                kitchen standards, gracious hospitality, and joyful family celebrations.
              </p>
            </article>

            <article className="rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] p-7 space-y-3">
              <p className="text-xs font-semibold text-[#C99E46]">03. Food Philosophy</p>
              <h3 className="font-display text-2xl font-semibold">
                Balance Over Excess
              </h3>
              <p className="text-sm leading-relaxed text-[#CBBBA6]">
                Great Indian cooking relies on roasting whole spices at the right temperature,
                patient simmering, and pairing rich curries with crisp tandoor breads and fresh
                chutneys.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Fresh Ingredients & Why Families Love Us */}
      <section className="bg-[#F6F0E6] py-16 lg:py-24 text-[#1A130E]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
              <p className="text-xs font-semibold tracking-wider text-[#8C6621]">
                Fresh Ingredients &amp; Quality
              </p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-balance sm:text-4xl">
                Why Families &amp; Professionals Choose Our Dining Room
              </h2>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#4E3D2F]">
                <p>
                  <strong className="text-[#1A130E]">Daily Market Sourcing:</strong> Fresh produce,
                  paneer, herbs, and dairy are inspected every morning before prep begins.
                </p>
                <p>
                  <strong className="text-[#1A130E]">Kitchen Cleanliness:</strong> Separate prep
                  stations for vegetarian and non-vegetarian dishes with strict hygiene protocols.
                </p>
                <p>
                  <strong className="text-[#1A130E]">Comfort for All Ages:</strong> Cushioned
                  banquette seating, calm ambient acoustics, and accommodating service for family
                  dinners, couples, and student celebrations.
                </p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('booking')}
                  className="inline-flex items-center gap-2 rounded-full bg-[#1A130E] px-6 py-3 text-sm font-semibold text-[#F6F0E6] hover:bg-[#2B2018] transition-colors cursor-pointer"
                >
                  <span>Reserve a Family Table</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] overflow-hidden rounded-2xl border border-[#1A130E]/15">
                <ResilientImage
                  src={IMAGES.diningInterior}
                  alt="Warm and serene family dining hall at Royal Family Restaurant"
                  className="h-full w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Chef Recommendations */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Chef’s Recommendations
              </p>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">
                Signature Dishes from Our Kitchen
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C99E46] hover:text-[#D8B05B] cursor-pointer"
            >
              <span>Browse Full Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {chefRecommendations.map((dish) => (
              <article
                key={dish.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#C99E46]/20 bg-[#1A130E]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <ResilientImage
                    src={dish.image}
                    alt={dish.imageAlt || dish.name}
                    title={dish.name}
                    motif={dish.motif}
                    className="h-full w-full"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div className="space-y-2">
                    <p className="text-xs text-[#C99E46]">
                      {dish.category} · Chef’s Special
                    </p>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-[#F6F0E6]">
                        {dish.name}
                      </h3>
                      <span className="text-base font-semibold text-[#C99E46] tabular-nums">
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
    </div>
  );
}
