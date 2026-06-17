"use client";
import React, { useRef, useEffect, useState } from 'react';

const faqs = [
  {
    question: "How can I place an order?",
    answer: "Simply browse our collection, select your favorite decor pieces, and contact us through Instagram or WhatsApp."
  },
  {
    question: "Do you offer nationwide delivery?",
    answer: "Yes, we deliver across India."
  },
  {
    question: "Do you offer custom sizes?",
    answer: "We currently offer standard sizes, but feel free to reach out with specific requests."
  },
  {
    question: "How can I track my order?",
    answer: "Tracking details are shared once your order is dispatched."
  }
];

export default function FaqAndCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
    if (contentRef?.current) observer?.observe(contentRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="faq"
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
      
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div ref={contentRef} className="reveal-up">
          
          {/* FAQ Section */}
          <div className="mb-24 text-center">
            <h2 className="stamped-text text-white text-4xl md:text-5xl leading-[0.9] mb-12">
              Frequently Asked <span className="text-saffron italic font-display font-normal">Questions.</span>
            </h2>
            
            <div className="max-w-2xl mx-auto text-left space-y-4">
              {faqs.map((faq, idx) => (
                <div 
                  key={idx}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button 
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-white font-medium hover:bg-white/5 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <svg 
                      width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" 
                      className={`transform transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-saffron' : 'text-white/50'}`}
                    >
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </button>
                  <div 
                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaq === idx ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <p className="text-white/70 font-light">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 w-full mb-24" />

          {/* Follow Our Journey & Final CTA */}
          <div className="text-center">
            <p className="text-saffron/80 font-semibold uppercase tracking-[0.3em] text-xs mb-6">Follow Our Journey</p>

            <h2 className="stamped-text text-white text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
              Ready to elevate<br />
              <span className="text-saffron italic font-display font-normal">your space?</span>
            </h2>

            <p className="text-white/60 text-lg font-light max-w-xl mx-auto leading-relaxed mb-12">
              Stay connected with us on Instagram for new arrivals, styling inspiration, exclusive offers, and behind-the-scenes updates. 
              <br /><br />
              <strong className="text-white">Decor that celebrates your style.</strong>
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <a
                href="#shop"
                className="btn-pulse inline-flex items-center gap-3 px-10 py-5 rounded-full bg-saffron text-mulberry font-bold text-xl hover:bg-sand transition-all shadow-saffron"
              >
                Shop Now
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/fabeha.collection_"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 rounded-full border border-white/20 text-white font-medium text-lg hover:bg-white/10 transition-all"
              >
                Follow @fabeha.collection_
              </a>
            </div>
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