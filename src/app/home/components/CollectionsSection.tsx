"use client";
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface ComparisonPair {
  id: string;
  conventional: {
    label: string;
    title: string;
    description: string;
    ingredients: string[];
    image: string;
    imageAlt: string;
    warning: string;
  };
  natural: {
    label: string;
    title: string;
    description: string;
    ingredients: string[];
    image: string;
    imageAlt: string;
    note: string;
  };
  ctaAfter?: boolean;
}

const comparisons: ComparisonPair[] = [
{
  id: 'crayons',
  conventional: {
    label: 'Conventional',
    title: 'Petroleum Crayon',
    description: 'Derived from crude oil byproducts. Leaves a waxy, flat film. The smell is chemical; the colors, oddly uniform.',
    ingredients: ['Paraffin wax (petroleum)', 'Synthetic pigment dyes', 'Chemical hardeners', 'Artificial fragrance'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_11b063c34-1772205670738.png",
    imageAlt: 'Clinical white background with row of conventional petroleum wax crayons in flat plastic wrapping',
    warning: 'Derived from non-renewable petroleum'
  },
  natural: {
    label: 'Fabeha Collection',
    title: 'Beeswax Crayon',
    description: 'Hand-rolled from raw beeswax and mineral earth pigments. Lays down rich, luminous color that blends like butter.',
    ingredients: ['Raw beeswax', 'Mineral earth pigments', 'Plant-based wax hardener'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1cc9e1599-1772205671496.png",
    imageAlt: 'Warm golden beeswax crayons with earthy pigment colors arranged on natural linen cloth with honeycomb texture',
    note: 'Only 3 ingredients. All from the earth.'
  }
},
{
  id: 'paint',
  conventional: {
    label: 'Conventional',
    title: 'Acrylic Paint',
    description: 'Plastic suspended in water. Releases microplastics when dry, flakes off over time, and never fully biodegrades.',
    ingredients: ['Acrylic polymer emulsion', 'Synthetic pigment', 'Preservatives (formaldehyde)', 'Defoamer chemicals', 'Fungicide additives'],
    image: "https://images.unsplash.com/photo-1658284478175-e1d4a59a3eca",
    imageAlt: 'Rows of identical plastic tubes of acrylic paint under harsh fluorescent lighting on white surface',
    warning: 'Releases microplastics. Contains preservatives.'
  },
  natural: {
    label: 'Fabeha Collection',
    title: 'Clay & Mineral Pigment',
    description: 'Ground from ochre, lapis, and iron-rich clay. Mixed with water and a drop of honey. The oldest paint on earth.',
    ingredients: ['Iron oxide ochre', 'Kaolin clay', 'Raw honey binder', 'Spring water'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_18caa60fd-1772205671067.png",
    imageAlt: 'Small ceramic bowls of rich earthy mineral pigment powders in ochre, sienna, and deep blue arranged on oak table',
    note: 'Four ingredients. Used for 40,000 years.'
  },
  ctaAfter: true
},
{
  id: 'glitter',
  conventional: {
    label: 'Conventional',
    title: 'Plastic Glitter',
    description: 'Tiny shards of aluminized polyester. Each piece will outlive everyone who ever used it. Found in ocean sediment worldwide.',
    ingredients: ['Polyethylene terephthalate (PET)', 'Aluminum coating', 'Synthetic dye pigment'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b1a86adf-1772205667979.png",
    imageAlt: 'Harsh closeup of synthetic plastic glitter under bright white light, appearing cold and industrial',
    warning: 'Microplastic. Never biodegrades.'
  },
  natural: {
    label: 'Fabeha Collection',
    title: 'Mica Flake',
    description: 'Hand-mined mica, split along its natural planes. Catches light the way morning dew catches light — alive, not manufactured.',
    ingredients: ['Natural mica mineral', 'Iron oxide tint (optional)'],
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b974b7e3-1772205668215.png",
    imageAlt: 'Natural mica flakes catching warm golden light on dark wood surface, showing iridescent mineral shimmer',
    note: 'Two ingredients. Mined, not manufactured.'
  }
}];


export default function ComparisonSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="compare" ref={sectionRef} className="relative py-24 bg-cream overflow-hidden">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-20">
        <div
          ref={(el) => {cardRefs.current[0] = el;}}
          className="reveal-up">
          
          <p className="text-terracotta font-semibold uppercase tracking-[0.3em] text-xs mb-4">The Comparison Journey</p>
          <h2 className="font-display text-5xl md:text-7xl text-mulberry leading-[0.92] tracking-tight mb-6">
            Feel the<br />
            <span className="italic font-normal text-terracotta">difference.</span>
          </h2>
          <p className="text-warm-brown/70 text-lg font-light max-w-xl mx-auto leading-relaxed">
            Scroll through each pair. The ingredient lists get shorter.
            The textures get richer. The choice becomes clear.
          </p>
        </div>
      </div>

      {/* Comparison pairs */}
      <div className="space-y-32 max-w-7xl mx-auto px-6">
        {comparisons.map((pair, idx) =>
        <div key={pair.id}>
            {/* Card pair */}
            <div className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-0">
              {/* Conventional card — desaturated/clinical */}
              <div
              ref={(el) => {cardRefs.current[idx * 3 + 1] = el;}}
              className="reveal-left delay-100 comparison-card md:card-stack-left w-full md:w-96 rounded-4xl overflow-hidden shadow-warm-lg"
              style={{ filter: 'saturate(0.3) contrast(0.9) brightness(1.05)' }}>
              
                <div className="aspect-[4/3] overflow-hidden">
                  <AppImage
                  src={pair.conventional.image}
                  alt={pair.conventional.imageAlt}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover" />
                
                </div>
                <div className="bg-zinc-100 p-6">
                  <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2 block">
                    {pair.conventional.label}
                  </span>
                  <h3 className="font-display text-2xl text-zinc-700 mb-2">{pair.conventional.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed mb-4">{pair.conventional.description}</p>
                  {/* Ingredient list */}
                  <div className="border-t border-zinc-200 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400 mb-2">Ingredients</p>
                    <ul className="space-y-1">
                      {pair.conventional.ingredients.map((ing, i) =>
                    <li key={i} className="flex items-center gap-2 text-xs text-zinc-500">
                          <span className="w-1 h-1 rounded-full bg-zinc-300 flex-shrink-0" />
                          {ing}
                        </li>
                    )}
                    </ul>
                  </div>
                  <div className="mt-4 px-3 py-2 rounded-xl bg-zinc-200/60 text-xs text-zinc-500 font-medium">
                    ⚠ {pair.conventional.warning}
                  </div>
                </div>
              </div>

              {/* VS badge */}
              <div className="relative z-20 md:mx-[-16px] flex-shrink-0">
                <div className="w-14 h-14 rounded-full bg-mulberry flex items-center justify-center shadow-warm-xl border-4 border-cream">
                  <span className="font-display text-saffron font-bold text-sm">vs</span>
                </div>
              </div>

              {/* Natural card — warm/textured */}
              <div
              ref={(el) => {cardRefs.current[idx * 3 + 2] = el;}}
              className="reveal-right delay-200 comparison-card md:card-stack-right w-full md:w-96 rounded-4xl overflow-hidden shadow-warm-xl">
              
                <div className="aspect-[4/3] overflow-hidden relative">
                  <AppImage
                  src={pair.natural.image}
                  alt={pair.natural.imageAlt}
                  width={400}
                  height={300}
                  className="w-full h-full object-cover" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-mulberry/20 to-transparent" />
                </div>
                <div className="p-6" style={{ background: 'linear-gradient(135deg, #F9F3E8 0%, #F2E8D0 100%)' }}>
                  <span className="text-xs font-semibold uppercase tracking-widest text-saffron mb-2 block">
                    {pair.natural.label}
                  </span>
                  <h3 className="font-display text-2xl text-mulberry mb-2">{pair.natural.title}</h3>
                  <p className="text-sm text-warm-brown/80 leading-relaxed mb-4">{pair.natural.description}</p>
                  {/* Ingredient list — shorter! */}
                  <div className="border-t border-saffron/20 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-terracotta mb-2">Ingredients</p>
                    <ul className="space-y-1">
                      {pair.natural.ingredients.map((ing, i) =>
                    <li key={i} className="flex items-center gap-2 text-xs text-warm-brown/70">
                          <span className="w-1 h-1 rounded-full bg-saffron flex-shrink-0" />
                          {ing}
                        </li>
                    )}
                    </ul>
                  </div>
                  <div className="mt-4 px-3 py-2 rounded-xl bg-saffron/15 text-xs text-mulberry font-semibold border border-saffron/20">
                    ✓ {pair.natural.note}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA between comparisons (after every 2nd pair) */}
            {pair.ctaAfter &&
          <div
            ref={(el) => {cardRefs.current[idx * 3 + 3] = el;}}
            className="reveal-up delay-200 text-center mt-16">
            
                <a
              href="#shop"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-mulberry text-saffron font-semibold text-lg hover:bg-terracotta hover:text-white transition-all shadow-warm-xl">
              
                  Shop the Collection
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <p className="text-warm-brown/50 text-sm mt-3 font-light">Free shipping on orders over $65</p>
              </div>
          }
          </div>
        )}
      </div>

      {/* Torn edge bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14" fill="#F2EAD9">
          <path d="M0,70 C100,30 200,60 360,40 C520,20 600,55 760,35 C920,15 1000,50 1160,28 C1320,6 1380,42 1440,20 L1440,70 Z" />
        </svg>
      </div>
    </section>);

}