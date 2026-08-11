import React from 'react';
import { AboutSection } from './website/components/AboutSection';
import { AssistantWidget } from './website/components/AssistantWidget';
import { AudienceCarousel } from './website/components/AudienceCarousel';
import { ContactSection } from './website/components/ContactSection';
import { FeaturesSection } from './website/components/FeaturesSection';
import { HeroSection } from './website/components/HeroSection';
import { SiteHeader } from './website/components/SiteHeader';
import { TeamSection } from './website/components/TeamSection';
import { TeamVisualization } from './website/components/TeamVisualization';
import './website/website.css';

export default function Website() {
  return (
    <div
      className="min-h-screen bg-[#EEF2F7] text-slate-900"
      style={{ fontFamily: '"Plus Jakarta Sans", "Manrope", "Segoe UI", sans-serif' }}
    >
      <SiteHeader />

      <main className="mx-auto w-full max-w-[96rem] px-4 pb-16 pt-8 md:px-6 md:pt-10">
        <HeroSection />
        <AudienceCarousel />
        <AboutSection />
        <FeaturesSection />
        <TeamSection />
        <TeamVisualization />
        <ContactSection />
      </main>

      <AssistantWidget />
    </div>
  );
}
