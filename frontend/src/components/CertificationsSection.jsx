import React from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Award, CheckCircle2, ShieldCheck, Database, Sparkles, Cpu, ExternalLink } from 'lucide-react';

export const CertificationsSection = () => {
  const { certifications } = PORTFOLIO_DATA;

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Award': return <Award size={24} />;
      case 'Database': return <Database size={24} />;
      case 'Sparkles': return <Sparkles size={24} />;
      case 'Cpu': return <Cpu size={24} />;
      default: return <Award size={24} />;
    }
  };

  return (
    <section id="certifications" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="pill-badge purple" style={{ marginBottom: '12px' }}>
            <ShieldCheck size={14} /> Verified Industry Credentials
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800' }}>
            Databricks & Anthropic <span className="gradient-text">Certifications</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '12px auto 0' }}>
            Demonstrated mastery across Machine Learning MLOps, Distributed Data Engineering, Generative AI RAG systems, and Claude Agent Architecture.
          </p>
        </div>

        {/* Certifications Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {certifications.map((cert) => (
            <div
              key={cert.id}
              className="glass-card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
                borderColor: cert.badgeColor ? `${cert.badgeColor}44` : undefined
              }}
            >
              <div>
                {/* Icon & Issuer Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <div style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '12px',
                    background: `${cert.badgeColor}22`,
                    color: cert.badgeColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: `1px solid ${cert.badgeColor}44`
                  }}>
                    {getIcon(cert.icon)}
                  </div>
                  <span className="pill-badge" style={{ borderColor: cert.badgeColor, color: cert.badgeColor, fontSize: '0.75rem' }}>
                    {cert.level}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', marginBottom: '8px', lineHeight: 1.3 }}>
                  {cert.title}
                </h3>

                <div style={{ fontSize: '0.875rem', color: 'var(--text-subtle)', marginBottom: '20px' }}>
                  Issued by <strong style={{ color: '#fff' }}>{cert.issuer}</strong>
                </div>

                {/* Skills Covered */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', fontWeight: '600', textTransform: 'uppercase' }}>
                    Verified Competencies:
                  </span>
                  {cert.skillsCovered.map((skill, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                      <CheckCircle2 size={14} style={{ color: cert.badgeColor }} />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Verification Note & Direct Link */}
              <div style={{
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justify: 'space-between'
              }}>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{
                    padding: '6px 12px',
                    fontSize: '0.75rem',
                    borderColor: `${cert.badgeColor}66`,
                    color: cert.badgeColor,
                    width: '100%',
                    justify: 'center'
                  }}
                >
                  Verify Credential <ExternalLink size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
