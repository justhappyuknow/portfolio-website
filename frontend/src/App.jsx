import React from 'react';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveDemos } from './components/InteractiveDemos';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AIChatbotWidget } from './components/AIChatbotWidget';

export function App() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh', background: 'var(--bg-dark)' }}>
      {/* Background Interactive Neural Particle Canvas */}
      <ParticleCanvas />

      {/* Glassmorphic Navigation Bar */}
      <Navbar />

      {/* Main Content Flow */}
      <main>
        <HeroSection />
        <InteractiveDemos />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <SkillsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive Pariyashi AI Assistant */}
      <AIChatbotWidget />
    </div>
  );
}

export default App;
