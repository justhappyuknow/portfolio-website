import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Filter, Code, Cpu, ExternalLink, X, ChevronRight, CheckCircle2, Copy, Check } from 'lucide-react';

export const ProjectsSection = () => {
  const { projects } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [copied, setCopied] = useState(false);

  const categories = ['All', 'Finance / BFSI', 'Aviation / Computer Vision', 'Construction / Document AI', 'Manufacturing', 'Cybersecurity (DRDO)'];

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  const handleCopyCode = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="projects" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="pill-badge purple" style={{ marginBottom: '12px' }}>
            <Cpu size={14} /> Production Enterprise Case Studies
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: '800' }}>
            Featured <span className="gradient-text">AI & Engineering Projects</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '12px auto 0' }}>
            Transforming experimental AI/ML POCs into high-scale, robust enterprise systems across multiple business verticals.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '9999px',
                fontSize: '0.85rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                background: selectedCategory === cat ? 'linear-gradient(135deg, #00f2fe, #4facfe)' : 'rgba(255, 255, 255, 0.05)',
                color: selectedCategory === cat ? '#040814' : 'var(--text-muted)',
                border: selectedCategory === cat ? 'none' : '1px solid var(--border-color)',
                boxShadow: selectedCategory === cat ? '0 4px 15px rgba(0, 242, 254, 0.3)' : 'none'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {filteredProjects.map((project) => (
            <div key={project.id} className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                {/* Top Badge & Priority */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <span className="pill-badge" style={{ fontSize: '0.75rem' }}>
                    {project.domainTag}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', fontFamily: 'Fira Code, monospace' }}>
                    Priority #{project.priority}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '12px', lineHeight: 1.3 }}>
                  {project.title}
                </h3>

                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px', lineHeight: 1.6 }}>
                  {project.shortDesc}
                </p>

                {/* Tech Badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span key={tech} style={{
                      fontSize: '0.75rem',
                      padding: '3px 10px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: 'var(--text-subtle)',
                      border: '1px solid rgba(255, 255, 255, 0.08)'
                    }}>
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary-cyan)', padding: '3px 6px' }}>
                      +{project.technologies.length - 5} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setActiveModalProject(project)}
                className="btn-secondary"
                style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}
              >
                View Architecture & Details <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* PROJECT ARCHITECTURE MODAL */}
        {activeModalProject && (
          <div className="modal-overlay" onClick={() => setActiveModalProject(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '32px' }}>
              
              {/* Modal Close Button */}
              <button
                onClick={() => setActiveModalProject(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  color: '#fff',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>

              {/* Header */}
              <div style={{ marginBottom: '24px' }}>
                <span className="pill-badge purple" style={{ marginBottom: '8px' }}>
                  {activeModalProject.domainTag}
                </span>
                <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginTop: '6px' }}>
                  {activeModalProject.title}
                </h2>
              </div>

              {/* Architecture Diagram Section */}
              <div style={{ marginBottom: '28px' }}>
                <h4 style={{ fontSize: '1rem', color: 'var(--primary-cyan)', marginBottom: '10px' }}>
                  System Architecture Flow
                </h4>
                <div style={{
                  background: '#04060a',
                  padding: '20px',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 242, 254, 0.2)',
                  fontFamily: 'Fira Code, monospace',
                  fontSize: '0.825rem',
                  color: '#38ef7d',
                  overflowX: 'auto',
                  whiteSpace: 'pre'
                }}>
                  {activeModalProject.architectureDiagram}
                </div>
              </div>

              {/* Key Technical Contributions */}
              <div style={{ marginBottom: '28px' }}>
                <h4 style={{ fontSize: '1rem', color: '#fff', marginBottom: '12px' }}>
                  Key Engineering Contributions
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {activeModalProject.keyContributions.map((contrib, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                      <CheckCircle2 size={18} style={{ color: 'var(--primary-cyan)', flexShrink: 0, marginTop: '2px' }} />
                      {contrib}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Code Snippet Preview */}
              {activeModalProject.codeSnippet && (
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-subtle)' }}>
                      Implementation Code Excerpt
                    </h4>
                    <button
                      onClick={() => handleCopyCode(activeModalProject.codeSnippet)}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: copied ? '#10b981' : 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.8rem'
                      }}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? 'Copied!' : 'Copy Code'}
                    </button>
                  </div>
                  <pre style={{
                    background: '#04060a',
                    padding: '16px',
                    borderRadius: '10px',
                    fontSize: '0.825rem',
                    color: '#f8fafc',
                    fontFamily: 'Fira Code, monospace',
                    overflowX: 'auto',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    <code>{activeModalProject.codeSnippet}</code>
                  </pre>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
