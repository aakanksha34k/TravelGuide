export default function SocialHub() {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Social <span className="text-gradient">Trip Planning</span></h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Invite friends, vote on itineraries, and build your perfect group trip together.</p>
      
      <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '40vh' }}>
        <h2 style={{ color: 'var(--accent-1)', marginBottom: '1rem' }}>Coming Soon</h2>
        <p style={{ color: 'var(--text-secondary)' }}>The collaborative voting and social sharing features are currently in development.</p>
      </div>
    </div>
  );
}
