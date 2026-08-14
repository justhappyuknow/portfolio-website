import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Sparkles, Award, ArrowRight, ShieldCheck, Cpu, Code2, Database, FileText } from 'lucide-react';

export const HeroSection = () => {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="hero" style={{ paddingTop: '140px', paddingBottom: '80px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Role Pill & Location */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
          <span className="pill-badge">
            <Cpu size={14} /> Software Developer @ Cognida.ai
          </span>
          <span className="pill-badge purple">
            <Award size={14} /> 4x Certified AI & Data Professional
          </span>
          <span style={{ color: 'var(--text-subtle)', fontSize: '0.85rem' }}>
            📍 {profile.location}
          </span>
        </div>

        {/* Main Headline */}
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', fontWeight: '800', lineHeight: 1.15, marginBottom: '20px' }}>
          Architecting <span className="gradient-text">Production AI</span> & <br />
          Enterprise <span className="gradient-text-purple">Data Engineering</span>
        </h1>

        {/* Subtitle Positioning Statement */}
        <p style={{
          fontSize: '1.2rem',
          color: 'var(--text-muted)',
          maxWidth: '820px',
          marginBottom: '36px',
          lineHeight: '1.7'
        }}>
          I build intelligent, production-ready applications at the intersection of <strong style={{ color: '#fff' }}>Generative AI, machine learning, computer vision, anomaly detection,</strong> and high-throughput data pipelines across <strong style={{ color: '#00f2fe' }}>Finance, Aviation, Construction, Manufacturing, and Cybersecurity.</strong>
        </p>

        {/* Call to Action Buttons */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '60px' }}>
          <a href="#ai-demos" className="btn-primary">
            <Sparkles size={18} /> Interactive AI Demos <ArrowRight size={16} />
          </a>
          <a href="#projects" className="btn-secondary">
            <Code2 size={18} /> View 8 Enterprise Projects
          </a>
          <a href="#certifications" className="btn-secondary" style={{ borderColor: 'rgba(121, 40, 202, 0.4)' }}>
            <Award size={18} style={{ color: '#c084fc' }} /> 4 Certifications
          </a>
        </div>

        {/* Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '20px'
        }}>
          {profile.metrics.map((metric, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '24px' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'Outfit, sans-serif' }} className="gradient-text">
                {metric.value}
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '600', color: '#fff', margin: '4px 0' }}>
                {metric.label}
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                {metric.highlight}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
