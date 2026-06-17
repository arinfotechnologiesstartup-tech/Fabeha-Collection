"use client";
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface CollectionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const collections: CollectionItem[] = [
  {
    id: 'cushion-covers',
    title: 'Cushion Covers',
    description: 'Beautifully embroidered and hand-tufted cushion covers to add texture and color to your living spaces.',
    image: '/assets/images/cushion-cover-abstract-boho-square-02.jpg',
    imageAlt: 'Handcrafted abstract cushion cover'
  },
  {
    id: 'bolsters-pillows',
    title: 'Bolsters & Pillows',
    description: 'Elegant cylindrical bolsters and accent pillows, perfect for lounging and decorative layering.',
    image: '/assets/images/bolster-cover-sunflower-store-display-01.jpg',
    imageAlt: 'Sunflower embroidered bolster covers'
  },
  {
    id: 'tote-bags',
    title: 'Artisan Tote Bags',
    description: 'Spacious, durable, and stylish tote bags featuring intricate floral and geometric embroidery.',
    image: '/assets/images/tote-bag-floral-colorful-embroidered-01.jpg',
    imageAlt: 'Embroidered tote bag with floral design'
  },
  {
    id: 'macrame-decor',
    title: 'Macramé & Decor',
    description: 'Hand-knotted macramé wall hangings and woven textiles that bring a warm, bohemian touch to your home.',
    image: '/assets/images/bolster-cover-woven-tassel-yellow-01.jpg',
    imageAlt: 'Macrame wall hanging and woven textiles'
  }
];

export default function CollectionsSection() {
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
    <section id="collections" ref={sectionRef} className="relative py-24 bg-cream overflow-hidden">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <div
          ref={(el) => {cardRefs.current[0] = el;}}
          className="reveal-up">
          
          <p className="text-terracotta font-semibold uppercase tracking-[0.3em] text-xs mb-4">Explore</p>
          <h2 className="font-display text-5xl md:text-7xl text-mulberry leading-[0.92] tracking-tight mb-6">
            Our <span className="italic font-normal text-terracotta">Collection.</span>
          </h2>
          <p className="text-warm-brown/70 text-lg font-light max-w-xl mx-auto leading-relaxed">
            From intricate embroidery to cozy tufted designs, discover handcrafted pieces made for every room.
          </p>
        </div>
      </div>

      {/* Collections Grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {cardRefs.current[idx + 1] = el;}}
              className="reveal-up group relative rounded-4xl overflow-hidden shadow-warm-xl aspect-[4/5] md:aspect-square"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <AppImage
                src={item.image}
                alt={item.imageAlt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mulberry/90 via-mulberry/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="font-display text-3xl md:text-4xl text-saffron mb-3">{item.title}</h3>
                <p className="text-white/90 text-sm md:text-base font-light leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 max-w-sm">
                  {item.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-saffron opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                  <span className="text-xs uppercase tracking-widest font-semibold">Explore Collection</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Torn edge bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14" fill="#F2EAD9">
          <path d="M0,70 C100,30 200,60 360,40 C520,20 600,55 760,35 C920,15 1000,50 1160,28 C1320,6 1380,42 1440,20 L1440,70 Z" />
        </svg>
      </div>
    </section>
  );
}