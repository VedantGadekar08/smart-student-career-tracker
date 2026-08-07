import { Link } from 'react-router-dom';
import {
  FiCode,
  FiAward,
  FiFolder,
  FiBookOpen,
  FiBriefcase,
  FiBarChart2,
  FiArrowRight,
  FiZap,
} from 'react-icons/fi';

const features = [
  {
    icon: FiCode,
    title: 'Skills Tracking',
    text: 'Track and categorize your technical skills with proficiency levels to visualize your growth.',
  },
  {
    icon: FiAward,
    title: 'Certifications',
    text: 'Store and manage all your certifications and courses in one organized portfolio.',
  },
  {
    icon: FiFolder,
    title: 'Project Portfolio',
    text: 'Showcase your projects with tech stacks, GitHub links, and completion statuses.',
  },
  {
    icon: FiBookOpen,
    title: 'Study Planner',
    text: 'Log study sessions, track hours, and build consistent learning habits over time.',
  },
  {
    icon: FiBriefcase,
    title: 'Placement Tracker',
    text: 'Monitor job applications through every stage from applied to offered.',
  },
  {
    icon: FiBarChart2,
    title: 'Smart Analytics',
    text: 'Get insights into your progress with beautiful charts and data-driven summaries.',
  },
];

const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* ── Hero Section ── */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <FiZap size={14} />
            Smart Student Career Tracker
          </div>
          <h1 className="hero-title">
            <span className="gradient-text">Track Your Career</span>
            <br />
            Journey
          </h1>
          <p className="hero-subtitle">
            The all-in-one platform to manage your skills, certifications, projects, study plans,
            and job applications. Build your career portfolio and land your dream job.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started
              <FiArrowRight />
            </Link>
            <Link to="/login" className="btn btn-secondary btn-lg">
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features Section ── */}
      <section className="features-section">
        <div className="section-header">
          <h2 className="section-title">
            <span className="gradient-text">Everything You Need</span>
          </h2>
          <p className="section-subtitle">
            Powerful tools to track every aspect of your career development journey.
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card glass-card-hover feature-card"
              style={{ animationDelay: `${index * 0.1}s`, animation: 'fadeInUp 0.6s ease-out forwards' }}
            >
              <div className="feature-card-icon">
                <feature.icon />
              </div>
              <h3 className="feature-card-title">{feature.title}</h3>
              <p className="feature-card-text">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Stats Section ── */}
      <section className="stats-section">
        <div className="stats-grid">
          <div>
            <div className="stat-item-value">6+</div>
            <div className="stat-item-label">Modules</div>
          </div>
          <div>
            <div className="stat-item-value">∞</div>
            <div className="stat-item-label">Skills to Track</div>
          </div>
          <div>
            <div className="stat-item-value">24/7</div>
            <div className="stat-item-label">Access</div>
          </div>
          <div>
            <div className="stat-item-value">100%</div>
            <div className="stat-item-label">Free</div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="landing-footer">
        <p>© 2026 CareerTrack. Built for students, by students.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
