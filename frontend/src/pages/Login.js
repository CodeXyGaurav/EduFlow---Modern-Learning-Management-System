import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../api/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login(email, password);
      login({
        id: response.id,
        name: response.name,
        email: response.email,
        roles: response.roles
      }, response.token);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (type) => {
    switch(type) {
      case 'student':
        setEmail('student@lms.com');
        setPassword('student123');
        break;
      case 'teacher':
        setEmail('teacher@lms.com');
        setPassword('teacher123');
        break;
      case 'admin':
        setEmail('admin@lms.com');
        setPassword('admin123');
        break;
    }
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    padding: '2rem 1rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  };

  const formContainerStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '1.5rem',
    padding: '3rem',
    width: '100%',
    maxWidth: '450px',
    boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
    border: '1px solid rgba(255, 255, 255, 0.2)'
  };

  const titleStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
    fontSize: '2rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  };

  const subtitleStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#6b7280',
    fontSize: '0.875rem'
  };

  const demoAccountsStyle = {
    marginTop: '2rem',
    padding: '1.5rem',
    backgroundColor: '#f8fafc',
    borderRadius: '0.75rem',
    border: '1px solid #e2e8f0'
  };

  const demoButtonStyle = {
    display: 'block',
    width: '100%',
    padding: '0.5rem',
    margin: '0.25rem 0',
    backgroundColor: 'transparent',
    border: '1px solid #e2e8f0',
    borderRadius: '0.5rem',
    cursor: 'pointer',
    fontSize: '0.75rem',
    color: '#4b5563',
    transition: 'all 0.2s ease-in-out'
  };

  return (
    <div style={containerStyle}>
      <div className="fade-in" style={formContainerStyle}>
        <div style={{textAlign: 'center', marginBottom: '2rem'}}>
          <div style={{fontSize: '3rem', marginBottom: '0.5rem'}}>🎓</div>
          <h1 style={titleStyle}>Welcome Back</h1>
          <p style={subtitleStyle}>Sign in to your EduFlow account</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-error">
              ⚠️ {error}
            </div>
          )}
          
          <div className="form-group">
            <label className="form-label">📧 Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input"
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">🔒 Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
            style={{width: '100%', marginBottom: '1rem'}}
          >
            {loading ? (
              <>
                <span className="loading-spinner" style={{marginRight: '0.5rem'}}></span>
                Signing in...
              </>
            ) : (
              '🚀 Sign In'
            )}
          </button>
        </form>
        
        <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
          <span style={{color: '#6b7280', fontSize: '0.875rem'}}>
            Don't have an account?{' '}
          </span>
          <Link 
            to="/register" 
            style={{
              color: '#4f46e5', 
              textDecoration: 'none', 
              fontWeight: '600',
              fontSize: '0.875rem'
            }}
          >
            Create one here
          </Link>
        </div>

        <div style={demoAccountsStyle}>
          <h4 style={{
            margin: '0 0 1rem 0', 
            fontSize: '0.875rem', 
            fontWeight: '600', 
            color: '#374151',
            textAlign: 'center'
          }}>
            🎯 Quick Demo Access
          </h4>
          <div style={{display: 'grid', gap: '0.5rem'}}>
            <button 
              type="button"
              style={demoButtonStyle}
              onClick={() => fillDemoAccount('student')}
              onMouseOver={(e) => e.target.style.backgroundColor = '#e2e8f0'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              👨‍🎓 Student: student@lms.com
            </button>
            <button 
              type="button"
              style={demoButtonStyle}
              onClick={() => fillDemoAccount('teacher')}
              onMouseOver={(e) => e.target.style.backgroundColor = '#e2e8f0'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              👨‍🏫 Teacher: teacher@lms.com
            </button>
            <button 
              type="button"
              style={demoButtonStyle}
              onClick={() => fillDemoAccount('admin')}
              onMouseOver={(e) => e.target.style.backgroundColor = '#e2e8f0'}
              onMouseOut={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              👨‍💼 Admin: admin@lms.com
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;