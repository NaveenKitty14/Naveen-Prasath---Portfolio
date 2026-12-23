import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { JourneySection } from '../components/JourneySection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ServicesSection } from '../components/ServicesSection';
import { ContactSection } from '../components/ContactSection';
import { ToastNotification } from '../components/ToastNotification';
import { Footer } from '../components/Footer';

export default function PortfolioPage() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Naveen Prasath — Creative Designer & Developer';
    const targetSection = location.state?.scrollTo;
    if (targetSection) {
      const timer = setTimeout(() => {
        document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (targetSection === 'contact') {
          setTimeout(() => document.getElementById('formName')?.focus(), 420);
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [location.state]);

  return (
    <>
      <ScrollProgressBar />
      <div className="bg-ambient" aria-hidden="true">
        <div className="ambient-glow-mesh mesh-1" />
        <div className="ambient-glow-mesh mesh-2" />
        <div className="ambient-glow-mesh mesh-3" />
      </div>

      <div className="app-root">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <JourneySection />
          <ProjectsSection />
          <ServicesSection />
          <ContactSection />
        </main>
        <ToastNotification />
        <Footer />
      </div>
    </>
  );
}
