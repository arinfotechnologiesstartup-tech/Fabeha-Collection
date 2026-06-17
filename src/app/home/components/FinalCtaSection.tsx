"use client";
import React, { useRef, useEffect } from 'react';


export default function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );
    if (contentRef?.current) observer?.observe(contentRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="shop"
      className="relative py-24 overflow-hidden bg-mulberry-section"
      style={{ background: 'linear-gradient(160deg, #4A2040 0%, #3A1830 50%, #2E1228 100%)' }}
    >
      {/* Atmospheric blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="blob absolute top-1/4 left-1/4 w-80 h-80 opacity-25"
          style={{ background: 'radial-gradient(ellipse, #F4A024 0%, transparent 70%)' }}
        />
        <div
          className="blob-2 absolute bottom-1/4 right-1/4 w-64 h-64 opacity-20"
          style={{ background: 'radial-gradient(ellipse, #C8553D 0%, transparent 70%)' }}
        />
      </div>
      {/* Grain texture */}
      <div className="grain-overlay absolute inset-0 pointer-events-none" />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div ref={contentRef} className="reveal-up">
          <p className="text-saffron/60 font-semibold uppercase tracking-[0.3em] text-xs mb-6">You&apos;ve felt the difference</p>

          <h2 className="stamped-text text-white text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
            Now walk<br />
            <span className="text-saffron italic font-display font-normal">through the door.</span>
          </h2>

          <p className="text-white/60 text-lg font-light max-w-xl mx-auto leading-relaxed mb-12">
            Everything in our collection is grown, harvested, or pressed from something alive.
            Ready when you are.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href="#"
              className="btn-pulse inline-flex items-center gap-3 px-10 py-5 rounded-full bg-saffron text-mulberry font-bold text-xl hover:bg-sand transition-all shadow-saffron"
            >
              Shop the Collection
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full border border-white/20 text-white font-medium text-lg hover:bg-white/10 transition-all"
            >
              Browse by Craft Type
            </a>
          </div>

          {/* Trust signals */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {[
              { icon: '🌿', label: '100% Natural', sub: 'No synthetic chemicals' },
              { icon: '🚚', label: 'Free Shipping', sub: 'Orders over $65' },
              { icon: '♻', label: 'Zero Plastic', sub: 'All packaging compostable' },
              { icon: '🤝', label: 'Artisan Made', sub: 'Small-batch producers' },
            ]?.map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl mb-1">{item?.icon}</div>
                <p className="text-saffron font-semibold text-sm">{item?.label}</p>
                <p className="text-white/40 text-xs font-light">{item?.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Top torn edge (inverted) */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none z-10">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14 rotate-180" fill="#F2EDF5">
          <path d="M0,70 C90,32 200,58 360,38 C520,18 620,54 800,32 C980,10 1060,48 1220,26 C1380,4 1400,44 1440,22 L1440,70 Z"/>
        </svg>
      </div>
    </section>
  );
}