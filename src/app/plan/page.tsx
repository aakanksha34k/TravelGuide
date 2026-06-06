'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import ReactMarkdown from 'react-markdown';

export default function PlanTrip() {
  const searchParams = useSearchParams();
  const initialDest = searchParams.get('dest') || '';
  
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  const [input, setInput] = useState(initialDest ? `Plan a trip to ${initialDest} for me.` : '');
  const [loading, setLoading] = useState(false);

  // Auto send if there's an initial destination
  useEffect(() => {
    if (initialDest && messages.length === 0) {
      sendMessage(input);
    }
  }, [initialDest]);

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim()) return;
    
    const newMessages = [...messages, { role: 'user', content: messageText }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages })
      });
      
      const data = await response.json();
      if (data.reply) {
        setMessages([...newMessages, { role: 'assistant', content: data.reply }]);
      }
    } catch (error) {
      console.error('Error fetching AI response:', error);
      setMessages([...newMessages, { role: 'assistant', content: 'Oops! Something went wrong with the AI guide. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>AI Travel <span className="text-gradient">Planner</span></h2>
      
      <div className="glass-card" style={{ height: '60vh', display: 'flex', flexDirection: 'column', padding: '1rem' }}>
        
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {messages.length === 0 && !loading && (
            <div style={{ margin: 'auto', color: 'var(--text-secondary)', textAlign: 'center' }}>
              <p>Hi! I'm your BharatVoyage AI Guide. Where would you like to go?</p>
              <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>I can give you history, cost estimates, and nearby recommendations.</p>
            </div>
          )}
          
          {messages.map((msg, index) => (
            <div key={index} style={{
              alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
              background: msg.role === 'user' ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.08)',
              padding: '1rem 1.5rem',
              borderRadius: '20px',
              borderBottomRightRadius: msg.role === 'user' ? '4px' : '20px',
              borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '20px',
              maxWidth: '80%',
              lineHeight: 1.5
            }}>
              {msg.role === 'user' ? (
                msg.content
              ) : (
                <div className="markdown-content">
                   <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', padding: '1rem', background: 'rgba(255,255,255,0.08)', borderRadius: '20px', display: 'flex', gap: '0.5rem' }}>
              <div className="dot-typing"></div> Loading...
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about history, places, or budgets..." 
            style={{ 
              flex: 1, 
              padding: '1rem 1.5rem', 
              borderRadius: '9999px', 
              border: '1px solid var(--glass-border)', 
              background: 'rgba(0,0,0,0.2)', 
              color: 'white',
              outline: 'none'
            }} 
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
