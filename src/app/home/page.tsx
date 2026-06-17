import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import ComparisonSection from './components/ComparisonSection';
import LifestyleProofSection from './components/LifestyleProofSection';
import TestimonialsSection from './components/TestimonialsSection';
import FinalCtaSection from './components/FinalCtaSection';
import StickyKitBar from './components/StickyKitBar';

export default function HomePage() {
  return (
    <main className="bg-cream overflow-x-hidden">
      <Header />
      <HeroSection />
      <ComparisonSection />
      <LifestyleProofSection />
      <TestimonialsSection />
      <FinalCtaSection />
      <Footer />
      <StickyKitBar />
    </main>
  );
}