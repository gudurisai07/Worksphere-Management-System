export default function HomeView({ onNavigate }) {
  return (
    <div className="home-hero-content">
      {/* Badge */}
      <div className="home-badge">
        <span className="badge-dot" />
        <span>WORKSPHERE ENTERPRISE SUITE</span>
      </div>

      {/* Main Title — Workforce Management System */}
      <h1 className="home-main-title">
        <span className="title-line-1">Workforce</span>
        <span className="title-line-2">Management</span>
        <span className="title-line-3">
          <span className="title-gradient">Reimagined</span>
        </span>
      </h1>

      <p className="home-subtitle">
        Streamline manager onboarding, HR governance, and employee records in one unified, real-time workspace.
      </p>

      {/* CTA Buttons */}
      <div className="home-cta-group">
        <button
          className="home-cta-primary"
          onClick={() => onNavigate('register')}
        >
          <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="8.5" cy="7" r="4" />
            <line x1="20" y1="8" x2="20" y2="14" strokeLinecap="round" />
            <line x1="23" y1="11" x2="17" y2="11" strokeLinecap="round" />
          </svg>
          Register as Manager
        </button>
        <button
          className="home-cta-secondary"
          onClick={() => onNavigate('login')}
        >
          Sign In to Workspace
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Feature Highlights */}
      <div className="home-features-grid">
        <div className="home-feature-card">
          <div className="feature-icon feature-icon-indigo">⚡</div>
          <h3>Real-Time Roster</h3>
          <p>Create, update, and search employee records with instant database sync.</p>
        </div>
        <div className="home-feature-card">
          <div className="feature-icon feature-icon-cyan">🛡️</div>
          <h3>Role-Based Access</h3>
          <p>Dedicated portals for Managers and HR Admins with status &amp; promotion controls.</p>
        </div>
        <div className="home-feature-card">
          <div className="feature-icon feature-icon-emerald">☁️</div>
          <h3>Cloud Media &amp; Alerts</h3>
          <p>Interactive photo cropping, Cloudinary CDN avatars, and automated welcome emails.</p>
        </div>
      </div>
    </div>
  )
}
