"use client";
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    elementsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 bg-parchment overflow-hidden">
      
      {/* Torn top edge */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none z-10">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14 rotate-180" fill="#F9F3E8">
          <path d="M0,70 C100,30 200,60 360,40 C520,20 600,55 760,35 C920,15 1000,50 1160,28 C1320,6 1380,42 1440,20 L1440,70 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12">
        
        {/* About Us + Customer Favorites Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div ref={(el) => {elementsRef.current[0] = el;}} className="reveal-left">
            <p className="text-terracotta font-semibold uppercase tracking-[0.3em] text-xs mb-4">Our Story</p>
            <h2 className="font-display text-4xl md:text-5xl text-mulberry leading-[1.1] tracking-tight mb-6">
              More than decor—it&apos;s a way to express <span className="italic font-normal text-terracotta">your style.</span>
            </h2>
            <div className="space-y-4 text-warm-brown/80 font-light leading-relaxed">
              <p>
                At Fabeha Collection, we believe your home is a reflection of your personality.
              </p>
              <p>
                Our mission is to bring stylish, high-quality handcrafted textiles and home decor to those who appreciate elegance and comfort. Every piece in our collection is chosen with care to ensure it reflects modern aesthetics while preserving timeless craftsmanship.
              </p>
              <p>
                Whether you&apos;re restyling a living room, adding a pop of color to a bedroom, or gifting a loved one, Fabeha Collection helps you create spaces you love.
              </p>
            </div>
            
            {/* Customer Favorites List */}
            <div className="mt-8 p-6 bg-cream rounded-2xl shadow-warm-md border border-warm-brown/10">
              <h3 className="font-display text-xl text-mulberry mb-4">Customer Favorites</h3>
              <p className="text-sm text-warm-brown/70 mb-4 font-light">Loved by our customers for quality, comfort, and style.</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'Elegant Designs',
                  'Perfect Fitting',
                  'Premium Fabrics',
                  'Repeat Customer Favorites'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-warm-brown/80 font-medium">
                    <span className="w-5 h-5 rounded-full bg-saffron/20 flex items-center justify-center text-terracotta flex-shrink-0 text-xs">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div ref={(el) => {elementsRef.current[1] = el;}} className="reveal-right relative">
            <div className="aspect-[4/5] rounded-4xl overflow-hidden shadow-warm-xl relative">
              <AppImage
                src="/assets/images/store-display-shelf-multiple-02.jpg"
                alt="Handcrafted home decor pieces"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative blob behind image */}
            <div className="absolute -inset-10 -z-10 bg-saffron/20 rounded-full blur-3xl opacity-50" />
          </div>
        </div>

        {/* Why Choose Us */}
        <div ref={(el) => {elementsRef.current[2] = el;}} className="reveal-up text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl text-mulberry leading-[0.92] tracking-tight mb-4">
            Why Choose <span className="italic font-normal text-terracotta">Fabeha?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Premium Quality',
              description: 'Every piece is selected with attention to fabric quality, finishing, and comfort.',
              icon: '✨'
            },
            {
              title: 'Trendy Designs',
              description: 'Stay ahead of fashion trends with fresh collections updated regularly.',
              icon: '🎨'
            },
            {
              title: 'Affordable Fashion',
              description: 'Look stunning without spending a fortune.',
              icon: '💎'
            },
            {
              title: 'Customer First',
              description: 'We focus on delivering a smooth shopping experience with reliable support.',
              icon: '🤝'
            }
          ].map((feature, idx) => (
            <div 
              key={idx} 
              ref={(el) => {elementsRef.current[3 + idx] = el;}}
              className="reveal-up p-8 rounded-3xl bg-cream border border-warm-brown/5 shadow-warm-sm hover:shadow-warm-md transition-shadow"
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-2xl bg-saffron/15 flex items-center justify-center text-2xl mb-6">
                {feature.icon}
              </div>
              <h3 className="font-display text-xl text-mulberry mb-3">{feature.title}</h3>
              <p className="text-sm text-warm-brown/70 leading-relaxed font-light">{feature.description}</p>
            </div>
          ))}
        </div>

      </div>

      {/* Torn edge bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14" fill="#F2EDF5">
          <path d="M0,70 C100,30 200,60 360,40 C520,20 600,55 760,35 C920,15 1000,50 1160,28 C1320,6 1380,42 1440,20 L1440,70 Z" />
        </svg>
      </div>
    </section>
  );
}
