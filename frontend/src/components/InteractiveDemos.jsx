import React, { useState, useEffect } from 'react';
import { Cpu, Play, CheckCircle2, AlertTriangle, RefreshCw, Layers, Compass, Zap, Terminal } from 'lucide-react';

export const InteractiveDemos = () => {
  const [activeTab, setActiveTab] = useState('expense');

  // Expense Anomaly Simulator State
  const [expenseStep, setExpenseStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const expenseSteps = [
    {
      stage: '1. SME & AI Hypothesis Generation',
      detail: 'LLM generated 4 audit hypotheses: Benford\'s Law first-digit anomaly, Weekend high-claim velocity, Rounded amount clustering, and Category median deviation.',
      output: 'Hypothesis Validated: Claim #TX-8942 shows 3.8x median category deviation and round $5,000 amount.'
    },
    {
      stage: '2. LLM Pseudocode & Detection Logic',
      detail: 'Converting validated SME hypothesis into execution pseudocode for Isolation Forest and statistical Z-Score evaluation.',
      output: 'FOR EACH claim IN batch IF amount % 1000 == 0 AND z_score > 3.0 THEN flag_anomalous()'
    },
    {
      stage: '3. Python & Scikit-Learn Execution',
      detail: 'Executing multi-model ensemble (Isolation Forest + Benford Distribution check) on raw dataset.',
      output: 'Execution complete. Anomaly Union score: 0.94 / 1.00 (High Fraud Probability).'
    },
    {
      stage: '4. Auditor Plain-Language Explanation',
      detail: 'LLM synthesizes technical vector metrics into human-readable auditor explanation.',
      output: '⚠️ AUDIT ALERT: Transaction #TX-8942 flagged. Employee submitted $5,000 for "Office Supplies" on Sunday, exceeding 30-day median by 380% with non-standard Benford distribution.'
    }
  ];

  const handleRunExpenseSim = () => {
    setIsSimulating(true);
    setExpenseStep(0);
    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < expenseSteps.length) {
        setExpenseStep(current);
      } else {
        clearInterval(interval);
        setIsSimulating(false);
      }
    }, 1200);
  };

  // Fraud Stream Simulator State
  const [streamActive, setStreamActive] = useState(false);
  const [txFeed, setTxFeed] = useState([
    { id: 'TX-901', card: '**** 4912', merchant: 'Electronics Superstore', amount: '$1,299.00', score: '0.12 (Normal)', status: 'PASS' },
    { id: 'TX-902', card: '**** 1084', merchant: 'Coffee Shop', amount: '$4.50', score: '0.04 (Normal)', status: 'PASS' },
    { id: 'TX-903', card: '**** 8831', merchant: 'Overseas Wire Transfer', amount: '$8,450.00', score: '0.96 (High Fraud)', status: 'FLAGGED' }
  ]);

  useEffect(() => {
    if (!streamActive) return;
    const merchants = ['Gas Station', 'Luxury Watch Boutique', 'Online Gaming Depot', 'Supermarket', 'Crypto Exchange'];
    const interval = setInterval(() => {
      const isFraud = Math.random() > 0.65;
      const amount = isFraud ? `$${(Math.random() * 4000 + 1000).toFixed(2)}` : `$${(Math.random() * 80 + 5).toFixed(2)}`;
      const scoreNum = isFraud ? (Math.random() * 0.3 + 0.7).toFixed(2) : (Math.random() * 0.2).toFixed(2);
      const newTx = {
        id: `TX-${Math.floor(Math.random() * 900 + 100)}`,
        card: `**** ${Math.floor(Math.random() * 9000 + 1000)}`,
        merchant: merchants[Math.floor(Math.random() * merchants.length)],
        amount,
        score: `${scoreNum} (${isFraud ? 'High Fraud' : 'Normal'})`,
        status: isFraud ? 'FLAGGED' : 'PASS'
      };
      setTxFeed((prev) => [newTx, ...prev.slice(0, 4)]);
    }, 1500);
    return () => clearInterval(interval);
  }, [streamActive]);

  // Aviation Coordinate Sandbox State
  const [selectedPoint, setSelectedPoint] = useState({ x: 240, y: 160, lat: "37° 58' 42\" N", lon: "23° 43' 15\" E" });

  const handleChartClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    // Simulate OCR DMS affine transformation from pixel coords
    const calcLatDeg = (38.2 - (y / rect.height) * 1.5).toFixed(2);
    const calcLonDeg = (23.5 + (x / rect.width) * 1.8).toFixed(2);
    setSelectedPoint({
      x,
      y,
      lat: `${Math.floor(calcLatDeg)}° ${Math.floor((calcLatDeg % 1) * 60)}' N`,
      lon: `${Math.floor(calcLonDeg)}° ${Math.floor((calcLonDeg % 1) * 60)}' E`
    });
  };

  return (
    <section id="ai-demos" style={{ padding: '80px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="pill-badge purple" style={{ marginBottom: '12px' }}>
            <Zap size={14} /> Live Architecture Sandbox
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 600 }}>
            Interactive <span className="gradient-text">AI & ML Pipeline Simulators</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '12px auto 0' }}>
            Experience real-world AI pipeline execution logic built for enterprise deployments in Finance, Aviation, and Streaming ML.
          </p>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('expense')}
            className={`btn-secondary ${activeTab === 'expense' ? 'gradient-border' : ''}`}
            style={{
              borderColor: activeTab === 'expense' ? 'var(--primary-cyan)' : 'var(--border-color)',
              background: activeTab === 'expense' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <Layers size={18} /> Expense Anomaly Multi-Stage AI
          </button>
          <button
            onClick={() => setActiveTab('fraud')}
            className={`btn-secondary ${activeTab === 'fraud' ? 'gradient-border' : ''}`}
            style={{
              borderColor: activeTab === 'fraud' ? 'var(--primary-cyan)' : 'var(--border-color)',
              background: activeTab === 'fraud' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <Zap size={18} /> Real-Time Kafka & Spark Streaming
          </button>
          <button
            onClick={() => setActiveTab('aviation')}
            className={`btn-secondary ${activeTab === 'aviation' ? 'gradient-border' : ''}`}
            style={{
              borderColor: activeTab === 'aviation' ? 'var(--primary-cyan)' : 'var(--border-color)',
              background: activeTab === 'aviation' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.05)'
            }}
          >
            <Compass size={18} /> Aviation VFR Chart Georeferencer
          </button>
        </div>

        {/* TAB 1: Expense Anomaly Sandbox */}
        {activeTab === 'expense' && (
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700' }}>Multi-Layer Expense Anomaly Sandbox</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  SME Hypothesis → AI Pseudocode → Python Execution → LLM Auditor Review
                </p>
              </div>
              <button onClick={handleRunExpenseSim} disabled={isSimulating} className="btn-primary">
                {isSimulating ? <RefreshCw size={18} className="pulse-glow" /> : <Play size={18} />}
                {isSimulating ? 'Executing Pipeline...' : 'Run Pipeline Simulation'}
              </button>
            </div>

            {/* Stepper Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
              {expenseSteps.map((step, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '16px',
                    borderRadius: '12px',
                    background: idx === expenseStep ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.03)',
                    border: idx === expenseStep ? '1px solid var(--primary-cyan)' : '1px solid rgba(255, 255, 255, 0.08)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', fontSize: '0.9rem', color: idx <= expenseStep ? 'var(--primary-cyan)' : 'var(--text-muted)' }}>
                    {idx < expenseStep ? <CheckCircle2 size={16} style={{ color: '#10b981' }} /> : <Cpu size={16} />}
                    {step.stage}
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '8px' }}>
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Terminal Live Output */}
            <div style={{
              background: '#04060a',
              borderRadius: '12px',
              padding: '20px',
              fontFamily: 'Fira Code, monospace',
              border: '1px solid rgba(255, 255, 255, 0.12)'
            }}>
              <div style={{ color: 'var(--text-subtle)', fontSize: '0.8rem', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Terminal size={14} /> // Execution Console Log - Step {expenseStep + 1} of 4
              </div>
              <div style={{ color: '#e4e4e7', fontSize: '0.9rem' }}>
                {expenseSteps[expenseStep].output}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Fraud Streaming Simulator */}
        {activeTab === 'fraud' && (
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700' }}>Kafka + PySpark Structured Streaming Pipeline</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  Synthetic Data Gen → Kafka Topic → PySpark ML Random Forest → OpenSearch Indexing
                </p>
              </div>
              <button
                onClick={() => setStreamActive(!streamActive)}
                className={streamActive ? 'btn-secondary' : 'btn-primary'}
                style={{ borderColor: streamActive ? '#ef4444' : undefined }}
              >
                {streamActive ? 'Pause Kafka Stream' : 'Start Kafka Stream Simulator'}
              </button>
            </div>

            {/* Live Transaction Feed Table */}
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '12px' }}>TX ID</th>
                    <th style={{ padding: '12px' }}>Card Number</th>
                    <th style={{ padding: '12px' }}>Merchant Category</th>
                    <th style={{ padding: '12px' }}>Amount</th>
                    <th style={{ padding: '12px' }}>Spark ML Anomaly Score</th>
                    <th style={{ padding: '12px' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {txFeed.map((tx) => (
                    <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.05)', background: tx.status === 'FLAGGED' ? 'rgba(239, 68, 68, 0.1)' : 'transparent' }}>
                      <td style={{ padding: '12px', fontFamily: 'Fira Code, monospace', fontWeight: '600' }}>{tx.id}</td>
                      <td style={{ padding: '12px' }}>{tx.card}</td>
                      <td style={{ padding: '12px' }}>{tx.merchant}</td>
                      <td style={{ padding: '12px', fontWeight: '600' }}>{tx.amount}</td>
                      <td style={{ padding: '12px', color: tx.status === 'FLAGGED' ? '#ef4444' : '#10b981' }}>{tx.score}</td>
                      <td style={{ padding: '12px' }}>
                        <span className={`pill-badge ${tx.status === 'FLAGGED' ? 'purple' : 'emerald'}`} style={{ fontSize: '0.75rem' }}>
                          {tx.status === 'FLAGGED' ? <AlertTriangle size={12} /> : <CheckCircle2 size={12} />}
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Aviation Chart Georeferencer */}
        {activeTab === 'aviation' && (
          <div className="glass-card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700' }}>VFR Aviation Chart Coordinate Calculator</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  Click anywhere on the Greek AIP Chart canvas to compute real-time affine georeferenced coordinates via OCR neatline borders.
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'center' }}>
              {/* Interactive Canvas Map Visualizer */}
              <div
                onClick={handleChartClick}
                style={{
                  height: '300px',
                  borderRadius: '12px',
                  background: 'radial-gradient(circle at center, #0f2027, #203a43, #2c5364)',
                  position: 'relative',
                  cursor: 'crosshair',
                  border: '1px solid rgba(255, 255, 255, 0.16)',
                  overflow: 'hidden'
                }}
              >
                <div style={{ position: 'absolute', top: '10px', left: '10px', fontSize: '0.75rem', color: 'var(--primary-cyan)', fontFamily: 'Fira Code, monospace' }}>
                  GREEK AIP VFR CHART (ATHENS TMA)
                </div>
                {/* Simulated Grid Lines */}
                <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 0)', backgroundSize: '30px 30px' }} />
                
                {/* Selected Point Marker */}
                <div
                  style={{
                    position: 'absolute',
                    left: `${selectedPoint.x - 8}px`,
                    top: `${selectedPoint.y - 8}px`,
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: '#fafafa',
                    boxShadow: 'none',
                    border: '2px solid #fff'
                  }}
                />
              </div>

              {/* Geo Coordinate Output Box */}
              <div className="glass-panel" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--primary-cyan)', marginBottom: '12px' }}>
                  <Compass size={18} style={{ display: 'inline', marginRight: '6px' }} />
                  Calculated Georeference Output
                </h4>
                <div style={{ fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '10px', fontFamily: 'Fira Code, monospace' }}>
                  <div>Pixel Coords: <span style={{ color: '#fff' }}>[{selectedPoint.x}px, {selectedPoint.y}px]</span></div>
                  <div>Latitude (DMS): <span style={{ color: '#e4e4e7' }}>{selectedPoint.lat}</span></div>
                  <div>Longitude (DMS): <span style={{ color: '#e4e4e7' }}>{selectedPoint.lon}</span></div>
                  <div>Feature Detected: <span style={{ color: '#e4e4e7' }}>VOR/DME Reporting Node</span></div>
                  <div>OCR Neatline Affine Error: <span style={{ color: '#10b981' }}>&lt; 0.02 px</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
