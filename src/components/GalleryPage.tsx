import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

interface GalleryPageProps {
  onOpenLightbox: (index: number) => void;
}

const CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Interior',
  'Dining Area',
  'Signature Dishes',
  'Family Ambience',
];

export function GalleryPage({ onOpenLightbox }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryItem['category']>(
    'All'
  );

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="bg-[#0F0B08] text-[#F6F0E6] min-h-screen">
      <section className="border-b border-[#C99E46]/20 bg-[#140F0B] py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#C99E46]">
              Visual Gallery
            </p>
            <h1 className="font-display text-4xl font-semibold sm:text-5xl">
              Dining Spaces &amp; Plated Craftsmanship
            </h1>
            <p className="text-sm sm:text-base text-[#CBBBA6] leading-relaxed">
              Click any photograph to view it in full-screen lightbox mode.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery Categories"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#1A130E] p-1.5 border border-[#C99E46]/15"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C99E46] text-[#0F0B08] font-semibold'
                      : 'text-[#CBBBA6] hover:text-[#F6F0E6]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => {
              const globalIndex = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(globalIndex)}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C99E46]/20 bg-[#1A130E] text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C99E46]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    />
                    <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0F0B08]/75 text-[#F6F0E6] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-[#C99E46]">{item.category}</p>
                    <h2 className="font-display text-2xl font-semibold text-[#F6F0E6]">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#CBBBA6] leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
