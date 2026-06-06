'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Home() {
  const [destination, setDestination] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination.trim()) {
      router.push(`/plan?dest=${encodeURIComponent(destination)}`);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      
      <div style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', background: 'var(--accent-1)', filter: 'blur(150px)', opacity: 0.3, zIndex: -1, borderRadius: '50%' }}></div>
      <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: '400px', height: '400px', background: 'var(--accent-2)', filter: 'blur(200px)', opacity: 0.2, zIndex: -1, borderRadius: '50%' }}></div>

      <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
        Discover the <span className="text-gradient">Soul of India</span>
      </h1>
      <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', marginBottom: '3rem' }}>
        Your personal AI travel companion. Plan trips, explore rich history, book packages, and navigate seamlessly, even offline.
      </p>

      <form onSubmit={handleSearch} style={{ width: '100%', maxWidth: '600px', position: 'relative', marginBottom: '4rem' }}>
        <input 
          type="text" 
          placeholder="Where to? (e.g., Jaipur, Kerala, Hampi...)" 
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          style={{ 
            width: '100%', 
            padding: '1.5rem 2rem', 
            borderRadius: '9999px', 
            border: '1px solid var(--glass-border)', 
            background: 'var(--glass-bg)', 
            color: 'white',
            fontSize: '1.2rem',
            outline: 'none',
            backdropFilter: 'blur(10px)'
          }} 
        />
        <button type="submit" className="btn-primary" style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', padding: '1rem 2rem' }}>
          Explore
        </button>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', width: '100%' }}>
        <div className="glass-card">
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-1)' }}>✨ AI-Powered Planning</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Instantly generate personalized itineraries based on your interests, budget, and travel style.</p>
        </div>
        <div className="glass-card">
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-2)' }}>🌍 Multilingual Guides</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Read rich history and geography about monuments in your preferred language seamlessly.</p>
        </div>
        <div className="glass-card">
          <h3 style={{ marginBottom: '1rem', color: 'var(--accent-3)' }}>⚡ Offline Access</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Download your complete itinerary and guide to access without internet connections.</p>
        </div>
      </div>
    </div>
  );
}
