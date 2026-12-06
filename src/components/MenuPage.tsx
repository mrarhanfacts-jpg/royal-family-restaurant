import { useMemo, useState } from 'react';
import { Plus, Search, ShoppingBag } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from '../data/restaurantData';
import type { CartEntry } from './CartDrawer';
import { ResilientImage } from './ResilientImage';

interface MenuPageProps {
  cart: CartEntry[];
  onAddToCart: (item: MenuItem) => void;
  onOpenCart: () => void;
}

export function MenuPage({ cart, onAddToCart, onOpenCart }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | MenuCategory>('All');
  const [dietFilter, setDietFilter] = useState<'All' | 'Veg' | 'Non-Veg'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (dietFilter !== 'All' && item.dietary !== dietFilter) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, dietFilter, searchQuery]);

  const totalCartItems = cart.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalCartValue = cart.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const getItemQty = (id: string) =>
    cart.find((entry) => entry.item.id === id)?.quantity ?? 0;

  return (
    <div className="bg-[#0F0B08] text-[#F6F0E6] min-h-screen">
      {/* Header */}
      <section className="border-b border-[#C99E46]/20 bg-[#140F0B] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
                Our Menu · Sample INR Pricing
              </p>
              <h1 className="font-display text-4xl font-semibold sm:text-5xl">
                Curated Courses for Every Appetite
              </h1>
              <p className="text-sm sm:text-base text-[#CBBBA6] leading-relaxed">
                Explore starters, slow-simmered main courses, tandoor breads, fragrant rice,
                traditional desserts, and refreshing beverages. Sample prices are listed in
                Indian Rupees (₹) and can be customized anytime.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-3 self-start rounded-full border border-[#C99E46]/50 bg-[#1A130E] px-5 py-3 text-sm font-semibold text-[#F6F0E6] hover:border-[#C99E46] hover:bg-[#241A13] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-[#C99E46]" aria-hidden="true" />
              <span>Order Tray</span>
              <span className="text-[#C99E46] tabular-nums">
                {totalCartItems > 0 ? `${totalCartItems} · ₹${totalCartValue}` : 'Empty'}
              </span>
            </button>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-10 flex flex-col gap-4 border-t border-[#C99E46]/15 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Menu Categories"
              className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#1A130E] p-1.5 border border-[#C99E46]/15"
            >
              {(['All', ...MENU_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C99E46] text-[#0F0B08] font-semibold'
                        : 'text-[#CBBBA6] hover:text-[#F6F0E6]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 rounded-xl bg-[#1A130E] p-1 border border-[#C99E46]/15">
                {(['All', 'Veg', 'Non-Veg'] as const).map((diet) => (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setDietFilter(diet)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      dietFilter === diet
                        ? 'bg-[#2E2218] text-[#C99E46]'
                        : 'text-[#CBBBA6] hover:text-[#F6F0E6]'
                    }`}
                  >
                    {diet}
                  </button>
                ))}
              </div>

              <div className="relative flex-1 sm:w-56 sm:flex-none">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9E8B74]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes..."
                  aria-label="Search menu dishes"
                  className="w-full rounded-xl border border-[#C99E46]/20 bg-[#1A130E] py-2 pl-9 pr-3 text-sm text-[#F6F0E6] placeholder-[#9E8B74] focus:border-[#C99E46] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-[#C99E46]/20 bg-[#140F0B] p-12 text-center space-y-4">
              <p className="font-display text-2xl text-[#F6F0E6]">
                No dishes match your current filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setDietFilter('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center justify-center rounded-full bg-[#C99E46] px-5 py-2.5 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => {
                const qty = getItemQty(item.id);
                return (
                  <article
                    key={item.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt || `${item.name} — ${item.category}`}
                        title={item.name}
                        motif={item.motif}
                        className="h-full w-full"
                        imgClassName="group-hover:scale-105"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                      <div className="space-y-2">
                        <p className="text-xs text-[#CBBBA6]">
                          <span>{item.category}</span>
                          <span aria-hidden="true" className="mx-1.5">·</span>
                          <span
                            className={
                              item.dietary === 'Veg' ? 'text-emerald-400' : 'text-amber-400'
                            }
                          >
                            {item.dietary}
                          </span>
                          {item.highlight && (
                            <>
                              <span aria-hidden="true" className="mx-1.5">·</span>
                              <span className="text-[#C99E46] font-medium">
                                {item.highlight}
                              </span>
                            </>
                          )}
                        </p>

                        <div className="flex items-baseline justify-between gap-3">
                          <h2 className="font-display text-2xl font-semibold text-[#F6F0E6]">
                            {item.name}
                          </h2>
                          <span className="text-lg font-semibold text-[#C99E46] tabular-nums shrink-0">
                            ₹{item.price}
                          </span>
                        </div>

                        <p className="text-sm leading-relaxed text-[#CBBBA6]">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C99E46] px-4 py-2.5 text-sm font-semibold text-[#0F0B08] hover:bg-[#D8B05B] transition-colors cursor-pointer"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>{qty > 0 ? `Add Another (${qty} in tray)` : 'Add to Cart'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
