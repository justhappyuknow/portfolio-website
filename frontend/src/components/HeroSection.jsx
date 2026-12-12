import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Award, ArrowRight, Cpu, Code2 } from 'lucide-react';

export const HeroSection = () => {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="hero" style={{ paddingTop: '148px', paddingBottom: '88px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '0 24px' }}>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '28px' }}>
          <span className="pill-badge">
            <Cpu size={13} /> Software Developer @ Cognida.ai
          </span>
          <span className="pill-badge">
            <Award size={13} /> 4x Certified AI & Data Professional
          </span>
          <span className="pill-badge">
            {profile.location}
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.2vw, 4.25rem)',
          fontWeight: 600,
          lineHeight: 1.08,
          letterSpacing: '-0.035em',
          marginBottom: '22px',
          maxWidth: '14em',
          color: '#fafafa'
        }}>
          Architecting Production AI & Enterprise Data Engineering
        </h1>

        <p style={{
          fontSize: '1.05rem',
          color: 'var(--text-muted)',
          maxWidth: '680px',
          marginBottom: '32px',
          lineHeight: 1.7
        }}>
          I build intelligent, production-ready applications at the intersection of <strong style={{ color: '#fafafa', fontWeight: 550 }}>Generative AI, machine learning, computer vision, anomaly detection,</strong> and high-throughput data pipelines across <strong style={{ color: '#fafafa', fontWeight: 550 }}>Finance, Aviation, Construction, Manufacturing, and Cybersecurity.</strong>
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '56px' }}>
          <a href="#ai-demos" className="btn-primary">
            Interactive AI Demos <ArrowRight size={16} />
          </a>
          <a href="#projects" className="btn-secondary">
            <Code2 size={16} /> View 8 Enterprise Projects
          </a>
          <a href="#certifications" className="btn-secondary">
            <Award size={16} /> 4 Certifications
          </a>
        </div>

        {/* Metrics Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '12px',
          overflow: 'hidden',
          background: 'rgba(255, 255, 255, 0.08)',
          gap: '1px'
        }}>
          {profile.metrics.map((metric, idx) => (
            <div key={idx} style={{ padding: '22px 24px', background: '#09090b' }}>
              <div style={{ fontSize: '1.65rem', fontWeight: 600, fontFamily: 'var(--font-mono)', letterSpacing: '-0.04em', color: '#fafafa' }}>
                {metric.value}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 500, color: '#e4e4e7', marginTop: '6px' }}>
                {metric.label}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '2px' }}>
                {metric.highlight}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
