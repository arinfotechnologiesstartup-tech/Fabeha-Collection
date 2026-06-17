"use client";
import React, { useState, useEffect } from 'react';

export default function StickyKitBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return;
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      className={`sticky-kit-bar ${visible ? 'visible' : ''}`}
      role="complementary"
      aria-label="Build a starter kit"
    >
      <div
        className="mx-4 mb-4 rounded-2xl px-5 py-3 flex items-center justify-between gap-4 shadow-warm-xl"
        style={{ background: 'linear-gradient(135deg, #F9F3E8 0%, #F2E8D0 100%)', border: '1px solid rgba(244, 160, 36, 0.2)' }}
      >
        {/* Left */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-full bg-saffron/20 flex items-center justify-center flex-shrink-0">
            <span className="text-lg">🎨</span>
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-mulberry text-sm leading-tight">Not sure where to start?</p>
            <p className="text-warm-brown/60 text-xs font-light hidden sm:block">Answer 3 questions. Get a curated starter kit.</p>
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href="#"
            className="px-5 py-2.5 rounded-full bg-mulberry text-saffron font-semibold text-sm whitespace-nowrap hover:bg-terracotta hover:text-white transition-all"
          >
            Build a Starter Kit
          </a>
          <button
            onClick={() => { setVisible(false); setDismissed(true); }}
            className="w-8 h-8 rounded-full flex items-center justify-center text-warm-brown/40 hover:text-warm-brown hover:bg-warm-brown/10 transition-all"
            aria-label="Dismiss"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}