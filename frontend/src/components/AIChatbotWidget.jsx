import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles } from 'lucide-react';

export const AIChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Hi! I'm Pariyashi's AI Assistant. Ask me anything about her projects at Cognida.ai, Databricks/Anthropic certifications, machine learning pipelines, or tech stack!"
    }
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInput('');
    setLoading(true);

    try {
      // Try fetching from Django API backend
      const res = await fetch('http://localhost:8000/api/ai-chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: userText })
      });
      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, { sender: 'bot', text: data.reply }]);
        setLoading(false);
        return;
      }
    } catch (err) {
      // Fallback client-side answering if Django server isn't running
    }

    // Client-side intelligent fallback response
    setTimeout(() => {
      const q = userText.toLowerCase();
      let answer = "";
      if (q.includes('certif') || q.includes('databricks') || q.includes('claude')) {
        answer = "Pariyashi holds 4 elite certifications: 3x Databricks Certified (ML Professional, Data Engineer Professional, GenAI Engineer Associate) and Anthropic Claude Certified Architect – Foundation.";
      } else if (q.includes('cognida') || q.includes('experience') || q.includes('work')) {
        answer = "Pariyashi joined Cognida.ai as an intern in Jan 2025 and rapidly transitioned into a full-time Software Developer role, building production AI/ML, Anomaly Detection, and Data Pipelines across Finance, Aviation, and Construction.";
      } else if (q.includes('project') || q.includes('fraud') || q.includes('anomaly') || q.includes('chart')) {
        answer = "Her key portfolio projects include Expense Anomaly Detection (Multi-layer LLM + Benford's Law), Real-Time Fraud Detection (Spark + Kafka), VFR Aviation Chart Intelligence (OpenCV + Georeferencing), and Construction PDF Schedule Intelligence.";
      } else if (q.includes('skill') || q.includes('python') || q.includes('spark') || q.includes('llm')) {
        answer = "Pariyashi's technical stack spans Python, PySpark, Apache Kafka, HDFS, PostgreSQL, OpenCV, YOLO, OpenAI API, Anthropic Claude, LangChain, React, FastAPI, Docker, and OpenSearch.";
      } else {
        answer = "Pariyashi Sahu is a Software Developer specializing in production-grade AI engineering, GenAI, data engineering, computer vision, and anomaly detection across enterprise applications.";
      }
      setMessages((prev) => [...prev, { sender: 'bot', text: answer }]);
      setLoading(false);
    }, 600);
  };

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 999 }}>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="btn-primary"
          style={{
            borderRadius: '9999px',
            padding: '14px 22px',
            boxShadow: '0 8px 30px rgba(0, 242, 254, 0.4)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <Sparkles size={20} />
          <span>Ask Pariyashi AI</span>
        </button>
      )}

      {/* Chatbox Window */}
      {isOpen && (
        <div style={{
          width: '360px',
          height: '480px',
          borderRadius: '20px',
          background: '#0f172a',
          border: '1px solid rgba(0, 242, 254, 0.3)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.25s ease-out'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, rgba(0, 242, 254, 0.15), rgba(121, 40, 202, 0.15))',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #00f2fe, #7928ca)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#040814'
              }}>
                <Bot size={18} />
              </div>
              <div>
                <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#fff' }}>Pariyashi AI Assistant</div>
                <div style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  ● Online Knowledge Assistant
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Body */}
          <div style={{
            flex: 1,
            padding: '16px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '82%',
                  padding: '10px 14px',
                  borderRadius: m.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: m.sender === 'user' ? 'linear-gradient(135deg, #00f2fe, #4facfe)' : 'rgba(255, 255, 255, 0.08)',
                  color: m.sender === 'user' ? '#040814' : '#f8fafc',
                  fontSize: '0.85rem',
                  lineHeight: '1.5',
                  fontWeight: m.sender === 'user' ? '600' : '400',
                  border: m.sender === 'bot' ? '1px solid rgba(255, 255, 255, 0.1)' : 'none'
                }}
              >
                {m.text}
              </div>
            ))}
            {loading && (
              <div style={{ alignSelf: 'flex-start', color: 'var(--text-subtle)', fontSize: '0.8rem', fontStyle: 'italic' }}>
                Pariyashi AI is thinking...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} style={{ padding: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', gap: '8px' }}>
            <input
              type="text"
              placeholder="Ask about projects, certifications, stack..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#fff',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '10px 14px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #00f2fe, #7928ca)',
                border: 'none',
                color: '#040814',
                cursor: 'pointer'
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
