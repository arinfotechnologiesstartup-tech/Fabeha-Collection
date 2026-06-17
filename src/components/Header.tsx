"use client";
import React, { useState, useEffect } from 'react';


export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-cream/90 backdrop-blur-md shadow-warm-sm border-b border-saffron/10'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="font-display text-2xl font-semibold text-mulberry tracking-tight group-hover:text-terracotta transition-colors">
            Fabeha
          </span>
          <span className="text-xs text-mauve font-medium uppercase tracking-[0.25em] mt-0.5 hidden sm:block">
            Collection
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-warm-brown/70">
          <a href="#about" className="hover:text-terracotta transition-colors">Our Materials</a>
          <a href="#compare" className="hover:text-terracotta transition-colors">Why Natural</a>
          <a href="#community" className="hover:text-terracotta transition-colors">Community</a>
          <a
            href="#shop"
            className="px-5 py-2.5 rounded-full bg-mulberry text-saffron font-semibold text-sm hover:bg-terracotta hover:text-white transition-all shadow-warm-sm"
          >
            Shop the Collection
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-mulberry transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-mulberry transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-mulberry transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-cream/95 backdrop-blur-md border-b border-saffron/10 px-6 py-6 flex flex-col gap-4">
          <a href="#about" onClick={() => setMenuOpen(false)} className="text-warm-brown font-medium hover:text-terracotta transition-colors">Our Materials</a>
          <a href="#compare" onClick={() => setMenuOpen(false)} className="text-warm-brown font-medium hover:text-terracotta transition-colors">Why Natural</a>
          <a href="#community" onClick={() => setMenuOpen(false)} className="text-warm-brown font-medium hover:text-terracotta transition-colors">Community</a>
          <a href="#shop" onClick={() => setMenuOpen(false)} className="px-5 py-3 rounded-full bg-mulberry text-saffron font-semibold text-center">Shop the Collection</a>
        </div>
      )}
    </nav>
  );
}