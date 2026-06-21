import React, { useState, useRef } from 'react';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const cardRef = useRef(null);

  // 3D Tilt Effect Logic
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Smooth tilting based on mouse position
    card.style.transform = `rotateX(${-y / 25}deg) rotateY(${x / 25}deg) translateZ(10px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    // Returns to stable 3D perspective when mouse leaves
    cardRef.current.style.transform = 'rotateX(5deg) rotateY(-2deg) translateZ(0px)';
  };

  const renderView = () => {
    switch (currentView) {
      case 'login':
        return (
          <div className="form-card">
            <h2>User Login</h2>
            <input type="email" placeholder="Email Address" />
            <input type="password" placeholder="Password" />
            <button className="btn-3d">Sign In</button>
            <p onClick={() => setCurrentView('register')}>Don't have an account? Register</p>
            <button className="btn-back" onClick={() => setCurrentView('home')}><span>←</span> Back to Home</button>
          </div>
        );
      case 'register':
        return (
          <div className="form-card">
            <h2>Create Account</h2>
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
            <input type="password" placeholder="Password" />
            <button className="btn-3d">Register Now</button>
            <p onClick={() => setCurrentView('login')}>Already have an account? Login</p>
            <button className="btn-back" onClick={() => setCurrentView('home')}><span>←</span> Back to Home</button>
          </div>
        );
      case 'events':
        return (
          <div className="view-card">
            <h2>Upcoming College Events</h2>
            <div className="events-grid">
              <div className="event-item">
                <div className="event-badge">Technical</div>
                <h3>Tech Hackathon 2026</h3>
                <p>Date: June 30</p>
              </div>
              <div className="event-item">
                <div className="event-badge cultural">Cultural</div>
                <h3>Cultural Fest</h3>
                <p>Date: July 05</p>
              </div>
            </div>
            <button className="btn-back" onClick={() => setCurrentView('home')}><span>←</span> Back to Home</button>
          </div>
        );
      case 'admin':
        return (
          <div className="view-card admin-panel">
            <h2>Admin Dashboard</h2>
            <div className="stats-row">
              <div className="stat-box"><h4>Total Registrations</h4><p>1,240</p></div>
              <div className="stat-box"><h4>Active Events</h4><p>12</p></div>
            </div>
            <button className="btn-back" onClick={() => setCurrentView('home')}><span>←</span> Back to Home</button>
          </div>
        );
      case 'home':
      default:
        return (
          <>
            <div className="brand-header">
              {/* Aapka Solid Idea: College Name Identity */}
              <h5 className="college-name">State Institute of Engineering and Technology</h5>
              <h1>College Event</h1>
              <h2>Management Portal</h2>
            </div>

            <nav className="nav-links-container">
              <button onClick={() => setCurrentView('login')} className="nav-link-btn">Login</button>
              <span className="nav-divider">•</span>
              <button onClick={() => setCurrentView('register')} className="nav-link-btn">Register</button>
              <span className="nav-divider">•</span>
              <button onClick={() => setCurrentView('events')} className="nav-link-btn">Events</button>
              <span className="nav-divider">•</span>
              <button onClick={() => setCurrentView('admin')} className="nav-link-btn">Admin Dashboard</button>
            </nav>

            <div className="cta-group">
              <button onClick={() => setCurrentView('login')} className="btn-3d">Login</button>
              <button onClick={() => setCurrentView('register')} className="btn-3d secondary">Register</button>
            </div>
          </>
        );
    }
  };

  return (
    <div className="bg-animate-wrapper">
      {/* Interactive 3D Ambient Lighting Orbs */}
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>

      <div 
        className="hero-container" 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {renderView()}
      </div>
    </div>
  );
}

export default App;