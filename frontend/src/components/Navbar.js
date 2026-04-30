import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };

  const navStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(229, 231, 235, 0.8)',
    padding: '1rem 0',
    position: 'sticky',
    top: 0,
    zIndex: 50,
    boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)'
  };

  const containerStyle = {
    maxWidth: '1200px', margin: '0 auto', padding: '0 1rem',
    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
  };

  const logoStyle = {
    fontSize: '1.75rem', fontWeight: '800',
    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    cursor: 'pointer', letterSpacing: '-0.025em'
  };

  const linkStyle = {
    color: '#374151', textDecoration: 'none', padding: '0.5rem 1rem',
    borderRadius: '0.5rem', cursor: 'pointer', fontWeight: '500',
    transition: 'all 0.2s ease-in-out', fontSize: '0.875rem'
  };

  const activeLinkStyle = { ...linkStyle, backgroundColor: '#f3f4f6', color: '#4f46e5' };

  const userInfoStyle = {
    display: 'flex', alignItems: 'center', gap: '0.75rem',
    padding: '0.5rem 1rem', backgroundColor: '#f9fafb',
    borderRadius: '0.75rem', border: '1px solid #e5e7eb'
  };

  const avatarStyle = {
    width: '32px', height: '32px', borderRadius: '50%',
    backgroundColor: '#4f46e5', display: 'flex', alignItems: 'center',
    justifyContent: 'center', color: 'white', fontWeight: '600', fontSize: '0.875rem'
  };

  const mobileMenuStyle = {
    display: isMenuOpen ? 'flex' : 'none',
    position: 'absolute', top: '100%', left: 0, right: 0,
    backgroundColor: 'white', borderTop: '1px solid #e5e7eb',
    flexDirection: 'column', padding: '1rem', gap: '0.5rem',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
  };

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <div style={logoStyle} onClick={() => navigate('/')}>🎓 EduFlow</div>

        <div style={{ display: isMobile ? 'none' : 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {currentUser ? (
            <>
              <span onClick={() => navigate('/dashboard')}
                style={window.location.pathname === '/dashboard' ? activeLinkStyle : linkStyle}>
                📊 Dashboard
              </span>
              <span onClick={() => navigate('/courses')}
                style={window.location.pathname === '/courses' ? activeLinkStyle : linkStyle}>
                📚 Courses
              </span>
              <div style={userInfoStyle}>
                <div style={avatarStyle}>{currentUser.name?.charAt(0)?.toUpperCase() || 'U'}</div>
                <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>{currentUser.name}</span>
              </div>
              <button className="btn btn-danger" onClick={handleLogout}>🚪 Logout</button>
            </>
          ) : (
            <>
              <span onClick={() => navigate('/login')} style={linkStyle}>🔑 Login</span>
              <button className="btn btn-primary" onClick={() => navigate('/register')}>✨ Get Started</button>
            </>
          )}
        </div>

        <button
          style={{ display: isMobile ? 'block' : 'none', padding: '0.5rem', border: 'none', background: 'transparent', cursor: 'pointer' }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <div style={mobileMenuStyle}>
        {currentUser ? (
          <>
            <span onClick={() => navigate('/dashboard')} style={linkStyle}>📊 Dashboard</span>
            <span onClick={() => navigate('/courses')} style={linkStyle}>📚 Courses</span>
            <div style={{ ...userInfoStyle, justifyContent: 'flex-start' }}>
              <div style={avatarStyle}>{currentUser.name?.charAt(0)?.toUpperCase() || 'U'}</div>
              <span>{currentUser.name}</span>
            </div>
            <button className="btn btn-danger" onClick={handleLogout}>🚪 Logout</button>
          </>
        ) : (
          <>
            <span onClick={() => navigate('/login')} style={linkStyle}>🔑 Login</span>
            <button className="btn btn-primary" onClick={() => navigate('/register')}>✨ Get Started</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
