"use client";
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Entrance animation
    const tl = [
    { el: eyebrowRef?.current, delay: 200 },
    { el: headlineRef?.current, delay: 400 },
    { el: ctaRef?.current, delay: 700 }];

    tl?.forEach(({ el, delay }) => {
      if (!el) return;
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, delay);
    });

    // Parallax on scroll
    const handleScroll = () => {
      if (!heroRef?.current || !overlayRef?.current) return;
      const scrollY = window.scrollY;
      overlayRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-end overflow-hidden">
      
      {/* Full-bleed lifestyle photo */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://images.unsplash.com/photo-1583391733959-f1830687f2e8?q=80&w=2574&auto=format&fit=crop"
          alt="Woman wearing elegant ethnic wear"
          fill
          className="object-cover object-top"
          priority />
        
        {/* Gradient overlay — warm dusk light */}
        <div className="absolute inset-0 bg-gradient-to-t from-mulberry/90 via-mulberry/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-mulberry/40 via-transparent to-transparent" />
      </div>

      {/* Atmospheric blobs */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-1 pointer-events-none parallax-slow">
        
        <div
          className="blob absolute top-1/4 right-1/4 w-96 h-96 opacity-20"
          style={{ background: 'radial-gradient(ellipse, #F4A024 0%, transparent 70%)' }} />
        
        <div
          className="blob-2 absolute bottom-1/3 left-1/5 w-64 h-64 opacity-15"
          style={{ background: 'radial-gradient(ellipse, #C8553D 0%, transparent 70%)' }} />
        
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-32 w-full">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div
            ref={eyebrowRef}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-saffron/30 bg-saffron/10 backdrop-blur-sm mb-8"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
            
            <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
            <span className="text-xs font-semibold text-saffron uppercase tracking-[0.25em]">
              Fabeha Collection
            </span>
          </div>

          {/* Stamped headline */}
          <div
            ref={headlineRef}
            style={{ opacity: 0, transform: 'translateY(30px)', transition: 'opacity 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
            
            <h1 className="stamped-text text-white text-5xl md:text-7xl lg:text-8xl leading-[0.92] mb-6">
              Elegance in<br />
              <span className="text-saffron italic font-display font-normal">Every Thread.</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-light leading-relaxed max-w-xl mt-6">
              Discover beautiful ethnic and fusion wear designed for women who love style, comfort, and confidence. From everyday elegance to festive glamour, Fabeha Collection brings you carefully curated outfits that make every moment special.
            </p>
          </div>

          {/* CTAs */}
          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row gap-4 mt-10"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}>
            
            <a
              href="#shop"
              className="btn-pulse inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-saffron text-mulberry font-semibold text-lg hover:bg-sand transition-all shadow-saffron">
              
              Shop Now
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#collections"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/30 text-white font-medium text-lg hover:bg-white/10 backdrop-blur-sm transition-all">
              
              View Collections
            </a>
          </div>
        </div>

        {/* Floating stat cards */}
        <div className="absolute bottom-20 right-6 md:right-12 hidden lg:flex flex-col gap-4">
          <div className="parchment-card rounded-3xl px-6 py-4 backdrop-blur-sm">
            <p className="font-display text-3xl font-semibold text-mulberry">Premium</p>
            <p className="text-xs text-warm-brown/60 uppercase tracking-widest font-medium">Quality Fabrics</p>
          </div>
          <div className="parchment-card rounded-3xl px-6 py-4 backdrop-blur-sm">
            <p className="font-display text-3xl font-semibold text-terracotta">Trendy</p>
            <p className="text-xs text-warm-brown/60 uppercase tracking-widest font-medium">Exclusive Designs</p>
          </div>
        </div>
      </div>

      {/* Torn paper bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20" fill="#FAF7F2">
          <path d="M0,80 C80,40 140,65 240,45 C340,25 400,60 520,38 C640,16 700,55 820,32 C940,9 1000,48 1120,28 C1240,8 1320,44 1440,22 L1440,80 Z" />
        </svg>
      </div>
    </section>);

}