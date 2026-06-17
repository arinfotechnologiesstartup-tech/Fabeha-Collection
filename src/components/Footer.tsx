import React from 'react';


export default function Footer() {
  return (
    <footer className="w-full border-t border-mulberry/20 bg-cream py-16 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Left — Logo + tagline */}
        <div className="space-y-2">
          <span className="font-display text-2xl font-semibold text-mulberry tracking-tight block">
            Fabeha
          </span>
          <p className="text-sm text-warm-brown/60 font-light max-w-xs leading-relaxed">
            Exquisite handcrafted textiles and home decor pieces.
          </p>
        </div>

        {/* Right — Links */}
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-warm-brown/60">
          <a href="#" className="hover:text-terracotta transition-colors focus:outline-none focus:text-terracotta">Shop</a>
          <a href="#" className="hover:text-terracotta transition-colors focus:outline-none focus:text-terracotta">Our Story</a>
          <a href="#" className="hover:text-terracotta transition-colors focus:outline-none focus:text-terracotta">Workshops</a>
          <a href="#" className="hover:text-terracotta transition-colors focus:outline-none focus:text-terracotta">Wholesale</a>
          <a href="#" className="hover:text-terracotta transition-colors focus:outline-none focus:text-terracotta">Privacy</a>
          <a href="#" className="hover:text-terracotta transition-colors focus:outline-none focus:text-terracotta">Terms</a>
        </div>
      </div>
      {/* Bottom row */}
      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-mulberry/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-warm-brown/40 uppercase tracking-widest">
          © 2026 Fabeha Collection
        </p>
        <div className="flex gap-4">
          {['instagram', 'pinterest', 'youtube']?.map((social) => (
            <a
              key={social}
              href={social === 'instagram' ? 'https://instagram.com/fabeha.collection_' : '#'}
              aria-label={social}
              className="w-9 h-9 rounded-full border border-mauve/30 flex items-center justify-center text-mauve hover:bg-mulberry hover:text-saffron hover:border-mulberry transition-all"
            >
              {social === 'instagram' && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              )}
              {social === 'pinterest' && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.17 1.22-5.17s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.26-.87 3.52-.25 1.05.52 1.9 1.55 1.9 1.86 0 3.11-2.39 3.11-5.22 0-2.15-1.45-3.66-3.53-3.66-2.4 0-3.82 1.8-3.82 3.67 0 .73.28 1.5.63 1.93.07.08.08.15.06.24-.06.27-.21.85-.24.97-.04.16-.13.19-.3.12-1.12-.52-1.82-2.17-1.82-3.49 0-2.84 2.07-5.44 5.96-5.44 3.13 0 5.56 2.23 5.56 5.21 0 3.11-1.96 5.61-4.67 5.61-.91 0-1.77-.47-2.06-1.03l-.56 2.1c-.2.78-.75 1.75-1.12 2.34.84.26 1.73.4 2.65.4 5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
                </svg>
              )}
              {social === 'youtube' && (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
                  <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none"/>
                </svg>
              )}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}