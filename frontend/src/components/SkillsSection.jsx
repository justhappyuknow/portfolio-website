import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Code2, Cpu, Database, Eye, Terminal, Layers, Globe, Server } from 'lucide-react';

export const SkillsSection = () => {
  const { skills } = PORTFOLIO_DATA;
  const [activeCategory, setActiveCategory] = useState(Object.keys(skills)[0]);

  const getCategoryIcon = (categoryName) => {
    switch (categoryName) {
      case 'AI & Machine Learning': return <Cpu size={18} />;
      case 'Generative AI & LLMs': return <Layers size={18} />;
      case 'Data Engineering': return <Database size={18} />;
      case 'Computer Vision & OCR': return <Eye size={18} />;
      case 'Databases & Search': return <Server size={18} />;
      case 'Backend & Web': return <Terminal size={18} />;
      case 'Frontend': return <Globe size={18} />;
      case 'DevOps & Infrastructure': return <Code2 size={18} />;
      default: return <Cpu size={18} />;
    }
  };

  return (
    <section id="skills" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="pill-badge" style={{ marginBottom: '12px' }}>
            <Terminal size={14} /> Full-Stack AI Toolkit
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 600 }}>
            Technical <span className="gradient-text">Skills & Capabilities</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '12px auto 0' }}>
            Comprehensive technology matrix spanning model engineering, distributed data pipelines, computer vision, web backends, and frontend applications.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="glass-card" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: 'var(--primary-cyan)' }}>
                {getCategoryIcon(category)}
                <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#fff' }}>
                  {category}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {items.map((skill) => (
                  <span
                    key={skill}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '0.825rem',
                      fontWeight: '500',
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: '#f8fafc',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.35)';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
