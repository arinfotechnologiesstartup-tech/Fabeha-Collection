"use client";
import React, { useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';

const testimonials = [
{
  name: 'Meridith Calloway',
  role: 'Homeschool parent · Portland, OR',
  quote: 'My kids have been drawing with these beeswax crayons for two years. The colors they produce are unlike anything I\'ve seen from a box store — warm, layered, alive. And I never worry about what\'s on their hands.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_154d8e825-1772100353078.png",
  imageAlt: 'Portrait of Meridith, a warm-smiling woman in her 30s with wavy auburn hair against a soft natural background',
  accent: 'saffron'
},
{
  name: 'Priya Ravenscroft',
  role: 'Fiber artist · Asheville, NC',
  quote: 'I switched to Fabeha Collection\'s plant dyes two seasons ago. The indigo is extraordinary — it shifts from slate to cobalt depending on how the yarn takes it. You simply cannot replicate that with synthetic dye.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_14f3d1b90-1772205669325.png",
  imageAlt: 'Portrait of Priya, a focused woman with dark hair and warm brown skin holding a skein of hand-dyed yarn',
  accent: 'terracotta'
},
{
  name: 'Thomas Eriksen',
  role: 'Kindergarten teacher · Burlington, VT',
  quote: 'Our classroom budget is tight, but I convinced our director to switch after showing her the ingredient list comparison. Fifteen children, zero reactions. The mica flakes in particular have become a favorite for our solstice projects.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_165998436-1772056487608.png",
  imageAlt: 'Portrait of Thomas, a bearded man in his 40s with kind eyes and a relaxed smile outdoors',
  accent: 'mauve'
}];


export default function TestimonialsSection() {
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
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const accentColors: Record<string, string> = {
    saffron: '#F4A024',
    terracotta: '#C8553D',
    mauve: '#A1869E'
  };

  return (
    <section
      id="community"
      className="relative py-24 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #F2EDF5 0%, #E8DDED 50%, #DDD0DC 100%)' }}>
      
      {/* Torn top edge */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none z-10">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14 rotate-180" fill="#F2EAD9">
          <path d="M0,70 C80,35 180,62 320,42 C460,22 540,58 700,36 C860,14 940,52 1100,30 C1260,8 1360,45 1440,24 L1440,70 Z" />
        </svg>
      </div>

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="blob absolute top-20 right-10 w-72 h-72 opacity-20"
          style={{ background: 'radial-gradient(ellipse, #A1869E 0%, transparent 70%)' }} />
        
        <div
          className="blob-2 absolute bottom-20 left-10 w-56 h-56 opacity-15"
          style={{ background: 'radial-gradient(ellipse, #4A2040 0%, transparent 70%)' }} />
        
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12">
        {/* Header */}
        <div
          ref={(el) => {cardRefs.current[0] = el;}}
          className="reveal-up text-center mb-16">
          
          <p className="text-mauve font-semibold uppercase tracking-[0.3em] text-xs mb-4">From the Community</p>
          <h2 className="font-display text-5xl md:text-6xl text-mulberry leading-[0.92] tracking-tight">
            Made by real<br />
            <span className="italic font-normal text-mauve">hands.</span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) =>
          <div
            key={i}
            ref={(el) => {cardRefs.current[i + 1] = el;}}
            className={`reveal-up delay-${(i + 1) * 100} group`}>
            
              <div className="parchment-card rounded-4xl p-7 h-full flex flex-col gap-5 hover:shadow-warm-xl transition-all duration-500">
                {/* Quote mark */}
                <div
                className="font-display text-6xl leading-none font-bold"
                style={{ color: accentColors[t.accent], opacity: 0.4 }}>
                
                  "
                </div>

                {/* Quote */}
                <blockquote className="font-display italic text-xl text-mulberry leading-relaxed flex-1">
                  {t.quote}
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-saffron/15">
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 grayscale-hover">
                    <AppImage
                    src={t.image}
                    alt={t.imageAlt}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover" />
                  
                  </div>
                  <div>
                    <p className="font-semibold text-mulberry text-sm">{t.name}</p>
                    <p className="text-xs text-warm-brown/50 font-light">{t.role}</p>
                  </div>
                  {/* Accent dot */}
                  <div
                  className="ml-auto w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: accentColors[t.accent] }} />
                
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Marquee of material names */}
        <div className="mt-20 overflow-hidden -mx-6">
          <div className="animate-marquee whitespace-nowrap">
            {['Beeswax · ', 'Mineral Pigment · ', 'Plant Dye · ', 'Mica Flake · ', 'Kaolin Clay · ', 'Iron Ochre · ', 'Raw Honey · ', 'Pressed Flowers · ', 'Beeswax · ', 'Mineral Pigment · ', 'Plant Dye · ', 'Mica Flake · ', 'Kaolin Clay · ', 'Iron Ochre · ', 'Raw Honey · ', 'Pressed Flowers · '].map((item, i) =>
            <span
              key={i}
              className="inline-block font-display italic text-2xl md:text-3xl text-mulberry/30 mx-2">
              
                {item}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Torn bottom */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-14" fill="#4A2040">
          <path d="M0,70 C90,32 200,58 360,38 C520,18 620,54 800,32 C980,10 1060,48 1220,26 C1380,4 1400,44 1440,22 L1440,70 Z" />
        </svg>
      </div>
    </section>);

}