export default function SafetyHub() {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Emergency & <span className="text-gradient">Safety Hub</span></h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        
        <div className="glass-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <h2 style={{ color: '#ef4444', marginBottom: '1rem' }}>🚨 Quick Contacts (India)</h2>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><strong>Police:</strong> 100 or 112</li>
            <li><strong>Ambulance:</strong> 102 or 108</li>
            <li><strong>Women Helpline:</strong> 1091</li>
            <li><strong>Tourist Helpline:</strong> 1363</li>
          </ul>
        </div>

        <div className="glass-card">
          <h2 style={{ color: 'var(--accent-1)', marginBottom: '1rem' }}>🏥 Nearby Hospitals</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Allow location access to find the nearest emergency medical centers.</p>
          <button className="btn-primary" style={{ marginTop: '1rem' }}>Locate Hospitals</button>
        </div>

        <div className="glass-card">
          <h2 style={{ color: 'var(--accent-2)', marginBottom: '1rem' }}>🏛️ Embassies</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Find your country's embassy or consulate for official assistance.</p>
          <button className="btn-primary" style={{ marginTop: '1rem' }}>Find Embassy</button>
        </div>

      </div>
    </div>
  );
}
