import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import NewArrivalsSection from './components/NewArrivalsSection';
import CollectionsSection from './components/CollectionsSection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqAndCtaSection from './components/FaqAndCtaSection';
import StickyKitBar from './components/StickyKitBar';

export default function HomePage() {
  return (
    <main className="bg-cream overflow-x-hidden">
      <Header />
      <HeroSection />
      <NewArrivalsSection />
      <CollectionsSection />
      <AboutSection />
      <TestimonialsSection />
      <FaqAndCtaSection />
      <Footer />
      <StickyKitBar />
    </main>
  );
}