import React from 'react';
import { Sparkles, ArrowUp } from 'lucide-react';

export const Footer = () => {
  return (
    <footer style={{
      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
      padding: '40px 0 24px',
      position: 'relative',
      zIndex: 10,
      background: 'rgba(5, 7, 12, 0.9)'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #00f2fe, #7928ca)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#040814',
              fontWeight: '800',
              fontFamily: 'Fira Code, monospace',
              fontSize: '0.85rem'
            }}>
              PS
            </div>
            <span style={{ fontWeight: '700', fontSize: '1rem', color: '#fff' }}>
              Pariyashi Sahu <span className="gradient-text">Portfolio</span>
            </span>
          </div>

          <p style={{ color: 'var(--text-subtle)', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} Pariyashi Sahu. Designed for AI & Enterprise Engineering Excellence.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: '#fff',
              padding: '8px 14px',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8rem'
            }}
          >
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
