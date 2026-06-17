"use client";
import React, { useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';

const newArrivals = [
{
  image: "/assets/images/cushion-cover-sunflower-square-01.jpg",
  alt: 'Sunflower embroidered square cushion cover',
  label: 'Sunflower Bloom',
  medium: 'Tufted Cotton'
},
{
  image: "/assets/images/tote-bag-floral-colorful-embroidered-01.jpg",
  alt: 'Colorful floral embroidered tote bag',
  label: 'Floral Tote',
  medium: 'Embroidered Jute'
},
{
  image: "/assets/images/bolster-cover-chevron-teal-mustard-01.jpg",
  alt: 'Teal and mustard chevron bolster cover',
  label: 'Chevron Bolster',
  medium: 'Handwoven Cotton'
},
{
  image: "/assets/images/cushion-cover-geometric-bohemian-01.jpg",
  alt: 'Bohemian geometric patterned cushion cover',
  label: 'Boho Geometric',
  medium: 'Textured Weave'
},
{
  image: "/assets/images/cushion-cover-butterfly-flower-square-01.jpg",
  alt: 'Butterfly and flower embroidered cushion cover',
  label: 'Butterfly Garden',
  medium: 'Premium Linen'
},
{
  image: "/assets/images/cushion-cover-bird-embroidered-square-01.jpg",
  alt: 'Vintage bird embroidered cushion cover',
  label: 'Vintage Avian',
  medium: 'Crewel Embroidery'
}];


export default function NewArrivalsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    if (titleRef?.current) observer?.observe(titleRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="new-arrivals"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #F2EAD9 0%, #EDE0C8 50%, #E8D5B0 100%)' }}>
      
      {/* Torn top edge */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none z-10">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14 rotate-180" fill="#FAF7F2">
          <path d="M0,70 C100,30 200,60 360,40 C520,20 600,55 760,35 C920,15 1000,50 1160,28 C1320,6 1380,42 1440,20 L1440,70 Z" />
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-6 pt-12">
        {/* Section header */}
        <div ref={titleRef} className="reveal-up text-center mb-16">
          <p className="text-terracotta font-semibold uppercase tracking-[0.3em] text-xs mb-4">Discover</p>
          <h2 className="font-display text-5xl md:text-6xl text-mulberry leading-[0.92] tracking-tight mb-4">
            New <span className="italic font-normal text-terracotta">Arrivals.</span>
          </h2>
          <p className="text-warm-brown/70 text-lg font-light max-w-lg mx-auto leading-relaxed mb-6">
            Fresh textures, vibrant colors, and handcrafted designs chosen for the modern home. Browse our newest collection and find your next favorite decor piece.
          </p>

          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-warm-brown/80 mb-4">
            <span className="flex items-center gap-1">✨ Premium Materials</span>
            <span className="flex items-center gap-1">✨ Handcrafted</span>
            <span className="flex items-center gap-1">✨ Unique Textures</span>
            <span className="flex items-center gap-1">✨ Artisan Made</span>
          </div>
        </div>

        {/* Scrollable gallery */}
        <div className="flex gap-5 overflow-x-auto no-scrollbar pb-6 snap-x snap-mandatory -mx-6 px-6">
          {newArrivals?.map((item, i) =>
          <div
            key={i}
            className="snap-start shrink-0 w-[80vw] md:w-72 group cursor-pointer">
            
              <div className="aspect-[4/5] rounded-4xl overflow-hidden relative shadow-warm-lg">
                <AppImage
                src={item?.image}
                alt={item?.alt}
                width={300}
                height={375}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-mulberry/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 opacity-0 group-hover:opacity-100">
                  <p className="font-display text-saffron italic text-xl">{item?.medium}</p>
                  <p className="text-white font-semibold">{item?.label}</p>
                </div>
              </div>
              <div className="mt-3 px-1">
                <p className="font-display text-mulberry text-lg">{item?.label}</p>
                <p className="text-xs text-warm-brown/50 uppercase tracking-widest">{item?.medium}</p>
              </div>
            </div>
          )}
        </div>

        {/* Scroll hint */}
        <div className="flex items-center justify-center gap-2 mt-4 text-warm-brown/40">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
        </div>
      </div>
      {/* Torn bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14" fill="#F2EDF5">
          <path d="M0,70 C80,35 180,62 320,42 C460,22 540,58 700,36 C860,14 940,52 1100,30 C1260,8 1360,45 1440,24 L1440,70 Z" />
        </svg>
      </div>
    </section>);

}