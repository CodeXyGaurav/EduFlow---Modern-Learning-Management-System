import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../api/auth';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      await authAPI.register(name, email, password);
      setSuccess('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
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
    background: 'linear-gradient(135deg, #10b981, #059669)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  };

  const subtitleStyle = {
    textAlign: 'center',
    marginBottom: '2rem',
    color: '#6b7280',
    fontSize: '0.875rem'
  };

  const passwordStrengthStyle = {
    fontSize: '0.75rem',
    color: '#6b7280',
    marginTop: '0.25rem'
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return '';
    if (password.length < 6) return '❌ Too short (min 6 characters)';
    if (password.length < 8) return '⚠️ Weak';
    if (password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)) return '✅ Strong';
    return '🔶 Medium';
  };

  return (
    <div style={containerStyle}>
      <div className="fade-in" style={formContainerStyle}>
        <div style={{textAlign: 'center', marginBottom: '2rem'}}>
          <div style={{fontSize: '3rem', marginBottom: '0.5rem'}}>✨</div>
          <h1 style={titleStyle}>Join EduFlow</h1>
          <p style={subtitleStyle}>Create your account and start learning</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          {error && (
            <div className="alert alert-error">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              ✅ {success}
            </div>
          )}
          
          <div className="form-group">
            <label className="form-label">👤 Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-input"
              required
            />
          </div>
          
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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
              required
            />
            <div style={passwordStrengthStyle}>
              {getPasswordStrength(password)}
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">🔒 Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="form-input"
              required
            />
            {confirmPassword && (
              <div style={passwordStrengthStyle}>
                {password === confirmPassword ? '✅ Passwords match' : '❌ Passwords do not match'}
              </div>
            )}
          </div>
          
          <button 
            type="submit" 
            className="btn btn-secondary"
            disabled={loading}
            style={{width: '100%', marginBottom: '1rem'}}
          >
            {loading ? (
              <>
                <span className="loading-spinner" style={{marginRight: '0.5rem'}}></span>
                Creating account...
              </>
            ) : (
              '🚀 Create Account'
            )}
          </button>
        </form>
        
        <div style={{textAlign: 'center', marginTop: '1.5rem'}}>
          <span style={{color: '#6b7280', fontSize: '0.875rem'}}>
            Already have an account?{' '}
          </span>
          <Link 
            to="/login" 
            style={{
              color: '#4f46e5', 
              textDecoration: 'none', 
              fontWeight: '600',
              fontSize: '0.875rem'
            }}
          >
            Sign in here
          </Link>
        </div>

        <div style={{
          marginTop: '2rem',
          padding: '1rem',
          backgroundColor: '#f0f9ff',
          borderRadius: '0.75rem',
          border: '1px solid #bae6fd',
          textAlign: 'center'
        }}>
          <div style={{fontSize: '0.75rem', color: '#0369a1'}}>
            🎓 By registering, you'll be assigned the <strong>Student</strong> role by default
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;