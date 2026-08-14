import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export const ExperienceSection = () => {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span className="pill-badge emerald" style={{ marginBottom: '12px' }}>
            <Briefcase size={14} /> Career Growth Story
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800' }}>
            Professional <span className="gradient-text">Work History</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '12px auto 0' }}>
            From early web development to defense cybersecurity log analytics and full-stack enterprise AI engineering at Cognida.ai.
          </p>
        </div>

        {/* Timeline List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '900px', margin: '0 auto' }}>
          {experience.map((exp) => (
            <div key={exp.id} className="glass-card" style={{ padding: '32px' }}>
              
              {/* Header Info */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: '#fff' }}>
                    {exp.role} <span className="gradient-text">@ {exp.company}</span>
                  </h3>
                  <div style={{ display: 'flex', gap: '16px', color: 'var(--text-subtle)', fontSize: '0.875rem', marginTop: '4px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={14} /> {exp.period}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} /> {exp.location}
                    </span>
                  </div>
                </div>
                <span className="pill-badge" style={{ fontSize: '0.8rem' }}>
                  {exp.type}
                </span>
              </div>

              {/* Description */}
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '20px', lineHeight: 1.6 }}>
                {exp.description}
              </p>

              {/* Highlights */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {exp.highlights.map((h, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: '#e2e8f0' }}>
                    <CheckCircle2 size={16} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                    {h}
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
