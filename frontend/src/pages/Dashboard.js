import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { enrollmentAPI } from '../api/enrollment';
import { courseAPI } from '../api/course';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 2500);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [enrollmentsData, coursesData] = await Promise.all([
        enrollmentAPI.getMyEnrollments(),
        courseAPI.getAllCourses()
      ]);
      setEnrollments(enrollmentsData);
      setCourses(coursesData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCourseById = (courseId) => {
    return courses.find(course => course.id === courseId);
  };

  const updateProgress = async (enrollmentId, newProgress) => {
    try {
      await enrollmentAPI.updateProgress(enrollmentId, newProgress);
      showToast('✅ Progress updated successfully!');
      fetchDashboardData();
    } catch (error) {
      alert('Failed to update progress');
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '🌅 Good morning';
    if (hour < 17) return '☀️ Good afternoon';
    return '🌙 Good evening';
  };

  const getProgressColor = (progress) => {
    if (progress < 30) return '#ef4444';
    if (progress < 70) return '#f59e0b';
    return '#10b981';
  };

  const averageProgress = enrollments.length > 0 
    ? Math.round(enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length)
    : 0;

  const completedCourses = enrollments.filter(e => e.progress === 100).length;
  const inProgressCourses = enrollments.filter(e => e.progress > 0 && e.progress < 100).length;

  const containerStyle = {
    padding: '2rem 1rem',
    maxWidth: '1200px',
    margin: '0 auto',
    minHeight: '80vh'
  };

  const headerStyle = {
    marginBottom: '3rem'
  };

  const welcomeCardStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    borderRadius: '1.5rem',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)'
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem'
  };

  const statCardStyle = {
    backgroundColor: 'white',
    borderRadius: '1rem',
    padding: '1.5rem',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    textAlign: 'center',
    border: '1px solid #e5e7eb'
  };

  const statIconStyle = {
    fontSize: '2rem',
    marginBottom: '0.5rem'
  };

  const statNumberStyle = {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#4f46e5',
    marginBottom: '0.25rem'
  };

  const statLabelStyle = {
    color: '#6b7280',
    fontSize: '0.875rem',
    fontWeight: '500'
  };

  const sectionTitleStyle = {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const courseCardStyle = {
    backgroundColor: 'white',
    borderRadius: '1rem',
    padding: '1.5rem',
    marginBottom: '1.5rem',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    border: '1px solid #e5e7eb',
    transition: 'all 0.2s ease-in-out'
  };

  const progressActionsStyle = {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '1rem',
    flexWrap: 'wrap'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{textAlign: 'center', padding: '4rem'}}>
          <div className="loading-spinner" style={{width: '40px', height: '40px', margin: '0 auto 1rem'}}></div>
          <p style={{color: '#6b7280'}}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {toast && (
        <div className="alert alert-success" style={{
          position: 'fixed', top: '20px', right: '20px', zIndex: 1000, minWidth: '250px'
        }}>
          {toast}
        </div>
      )}
      <div style={headerStyle}>
        <div style={welcomeCardStyle}>
          <h1 style={{fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem'}}>
            {getGreeting()}, {currentUser?.name}! 👋
          </h1>
          <p style={{opacity: 0.9, fontSize: '1.125rem'}}>
            Ready to continue your learning journey?
          </p>
        </div>

        <div style={statsGridStyle}>
          <div style={statCardStyle}>
            <div style={statIconStyle}>📚</div>
            <div style={statNumberStyle}>{enrollments.length}</div>
            <div style={statLabelStyle}>Total Courses</div>
          </div>
          
          <div style={statCardStyle}>
            <div style={statIconStyle}>📈</div>
            <div style={{...statNumberStyle, color: getProgressColor(averageProgress)}}>{averageProgress}%</div>
            <div style={statLabelStyle}>Average Progress</div>
          </div>
          
          <div style={statCardStyle}>
            <div style={statIconStyle}>✅</div>
            <div style={{...statNumberStyle, color: '#10b981'}}>{completedCourses}</div>
            <div style={statLabelStyle}>Completed</div>
          </div>
          
          <div style={statCardStyle}>
            <div style={statIconStyle}>⏳</div>
            <div style={{...statNumberStyle, color: '#f59e0b'}}>{inProgressCourses}</div>
            <div style={statLabelStyle}>In Progress</div>
          </div>
        </div>
      </div>

      <h2 style={sectionTitleStyle}>
        📖 My Learning Path
      </h2>
      
      {enrollments.length === 0 ? (
        <div style={courseCardStyle}>
          <div style={{textAlign: 'center', padding: '2rem'}}>
            <div style={{fontSize: '4rem', marginBottom: '1rem'}}>🎯</div>
            <h3 style={{color: '#374151', marginBottom: '0.5rem'}}>Start Your Learning Journey</h3>
            <p style={{color: '#6b7280', marginBottom: '2rem'}}>
              You haven't enrolled in any courses yet. Discover amazing courses to get started!
            </p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/courses')}
            >
              🚀 Browse Courses
            </button>
          </div>
        </div>
      ) : (
        enrollments.map(enrollment => {
          const course = getCourseById(enrollment.courseId);
          return (
            <div key={enrollment.id} style={courseCardStyle} className="fade-in">
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem'}}>
                <div>
                  <h3 style={{fontSize: '1.25rem', fontWeight: '700', color: '#111827', marginBottom: '0.5rem'}}>
                    {course?.title || 'Unknown Course'}
                  </h3>
                  <p style={{color: '#6b7280', fontSize: '0.875rem'}}>
                    {course?.description}
                  </p>
                </div>
                <div style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  backgroundColor: enrollment.progress === 100 ? '#dcfce7' : '#fef3c7',
                  color: enrollment.progress === 100 ? '#166534' : '#92400e'
                }}>
                  {enrollment.progress === 100 ? '✅ Completed' : '⏳ In Progress'}
                </div>
              </div>
              
              <div style={{marginBottom: '1rem'}}>
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
                  <span style={{fontSize: '0.875rem', fontWeight: '500', color: '#374151'}}>
                    📊 Progress
                  </span>
                  <span style={{fontSize: '0.875rem', fontWeight: '600', color: getProgressColor(enrollment.progress)}}>
                    {enrollment.progress}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{
                      width: `${enrollment.progress}%`,
                      backgroundColor: getProgressColor(enrollment.progress)
                    }}
                  />
                </div>
              </div>
              
              {enrollment.progress < 100 && (
                <div style={progressActionsStyle}>
                  <span style={{fontSize: '0.875rem', color: '#6b7280', alignSelf: 'center'}}>
                    Quick update:
                  </span>
                  <button 
                    className="btn btn-secondary"
                    style={{fontSize: '0.75rem', padding: '0.375rem 0.75rem'}}
                    onClick={() => updateProgress(enrollment.id, Math.min(enrollment.progress + 10, 100))}
                  >
                    +10%
                  </button>
                  <button 
                    className="btn btn-secondary"
                    style={{fontSize: '0.75rem', padding: '0.375rem 0.75rem'}}
                    onClick={() => updateProgress(enrollment.id, Math.min(enrollment.progress + 25, 100))}
                  >
                    +25%
                  </button>
                  <button 
                    className="btn btn-primary"
                    style={{fontSize: '0.75rem', padding: '0.375rem 0.75rem'}}
                    onClick={() => updateProgress(enrollment.id, 100)}
                  >
                    🎉 Complete
                  </button>
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

export default Dashboard;