import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courseAPI } from '../api/course';
import { enrollmentAPI } from '../api/enrollment';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3000);
  };

  const fetchCourseDetail = useCallback(async () => {
    try {
      const courseData = await courseAPI.getCourseById(id);
      setCourse(courseData);
      
      const enrollments = await enrollmentAPI.getMyEnrollments();
      const userEnrollment = enrollments.find(e => e.courseId === parseInt(id));
      setEnrollment(userEnrollment);
    } catch (error) {
      console.error('Error fetching course detail:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchCourseDetail();
  }, [fetchCourseDetail]);

  const handleEnroll = async () => {
    try {
      await enrollmentAPI.enrollInCourse(id);
      showToast('🎉 Successfully enrolled! Welcome to the course!');
      fetchCourseDetail();
    } catch (error) {
      alert('Failed to enroll in course');
    }
  };

  const containerStyle = {
    padding: '2rem 1rem',
    maxWidth: '900px',
    margin: '0 auto',
    minHeight: '80vh'
  };

  const backButtonStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#6b7280',
    textDecoration: 'none',
    fontSize: '0.875rem',
    marginBottom: '2rem',
    cursor: 'pointer',
    transition: 'color 0.2s ease-in-out'
  };

  const heroSectionStyle = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '1.5rem',
    padding: '3rem 2rem',
    color: 'white',
    marginBottom: '2rem',
    textAlign: 'center'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '800',
    marginBottom: '1rem',
    lineHeight: '1.2'
  };

  const descriptionStyle = {
    fontSize: '1.125rem',
    opacity: 0.9,
    lineHeight: '1.6',
    maxWidth: '600px',
    margin: '0 auto'
  };

  const contentGridStyle = {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: '2rem',
    marginBottom: '2rem'
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '1rem',
    padding: '2rem',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    border: '1px solid #e5e7eb'
  };

  const sidebarCardStyle = {
    ...cardStyle,
    height: 'fit-content',
    position: 'sticky',
    top: '2rem'
  };

  const progressCardStyle = {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: 'white',
    borderRadius: '1rem',
    padding: '2rem',
    marginTop: '2rem'
  };

  const infoItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem 0',
    borderBottom: '1px solid #f3f4f6'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{textAlign: 'center', padding: '4rem'}}>
          <div className="loading-spinner" style={{width: '40px', height: '40px', margin: '0 auto 1rem'}}></div>
          <p style={{color: '#6b7280'}}>Loading course details...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div style={containerStyle}>
        <div style={{textAlign: 'center', padding: '4rem'}}>
          <div style={{fontSize: '4rem', marginBottom: '1rem'}}>😕</div>
          <h2 style={{color: '#374151', marginBottom: '0.5rem'}}>Course Not Found</h2>
          <p style={{color: '#6b7280', marginBottom: '2rem'}}>
            The course you're looking for doesn't exist or has been removed.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/courses')}>
            🔙 Back to Courses
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle} className="fade-in">
      {toast && (
        <div className="alert alert-success" style={{
          position: 'fixed', top: '20px', right: '20px', zIndex: 1000, minWidth: '250px'
        }}>
          {toast}
        </div>
      )}
      <div 
        style={backButtonStyle}
        onClick={() => navigate('/courses')}
        onMouseOver={(e) => e.target.style.color = '#4f46e5'}
        onMouseOut={(e) => e.target.style.color = '#6b7280'}
      >
        ← Back to Courses
      </div>

      <div style={heroSectionStyle}>
        <h1 style={titleStyle}>{course.title}</h1>
        <p style={descriptionStyle}>{course.description}</p>
      </div>

      <div style={window.innerWidth > 768 ? contentGridStyle : {display: 'block'}}>
        <div>
          <div style={cardStyle}>
            <h2 style={{fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', color: '#111827'}}>
              📚 Course Overview
            </h2>
            
            <div style={{marginBottom: '2rem'}}>
              <h3 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#374151'}}>
                What you'll learn
              </h3>
              <ul style={{listStyle: 'none', padding: 0}}>
                <li style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem'}}>
                  ✅ <span>Comprehensive understanding of the subject matter</span>
                </li>
                <li style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem'}}>
                  ✅ <span>Practical skills and real-world applications</span>
                </li>
                <li style={{display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem'}}>
                  ✅ <span>Industry best practices and methodologies</span>
                </li>
                <li style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  ✅ <span>Hands-on experience through projects</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 style={{fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#374151'}}>
                Course Content
              </h3>
              <div style={{backgroundColor: '#f9fafb', borderRadius: '0.5rem', padding: '1rem'}}>
                <p style={{color: '#6b7280', fontSize: '0.875rem', margin: 0}}>
                  This course provides comprehensive coverage of the topic with structured learning modules, 
                  interactive content, and practical exercises designed to enhance your understanding and skills.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div style={sidebarCardStyle}>
            <h3 style={{fontSize: '1.125rem', fontWeight: '700', marginBottom: '1.5rem', color: '#111827'}}>
              📋 Course Information
            </h3>
            
            <div style={infoItemStyle}>
              <span>🆔</span>
              <div>
                <div style={{fontSize: '0.875rem', color: '#6b7280'}}>Course ID</div>
                <div style={{fontWeight: '600'}}>{course.id}</div>
              </div>
            </div>
            
            <div style={infoItemStyle}>
              <span>👨‍🏫</span>
              <div>
                <div style={{fontSize: '0.875rem', color: '#6b7280'}}>Instructor</div>
                <div style={{fontWeight: '600'}}>ID: {course.instructorId}</div>
              </div>
            </div>
            
            <div style={infoItemStyle}>
              <span>⏱️</span>
              <div>
                <div style={{fontSize: '0.875rem', color: '#6b7280'}}>Duration</div>
                <div style={{fontWeight: '600'}}>Self-paced</div>
              </div>
            </div>
            
            <div style={{...infoItemStyle, borderBottom: 'none'}}>
              <span>🎯</span>
              <div>
                <div style={{fontSize: '0.875rem', color: '#6b7280'}}>Level</div>
                <div style={{fontWeight: '600'}}>All Levels</div>
              </div>
            </div>

            {!enrollment ? (
              <button 
                className="btn btn-primary"
                onClick={handleEnroll}
                style={{width: '100%', marginTop: '1.5rem'}}
              >
                🚀 Enroll Now
              </button>
            ) : (
              <div style={{marginTop: '1.5rem'}}>
                <div style={{
                  padding: '0.75rem',
                  backgroundColor: '#dcfce7',
                  borderRadius: '0.5rem',
                  border: '1px solid #bbf7d0',
                  textAlign: 'center',
                  marginBottom: '1rem'
                }}>
                  <span style={{color: '#166534', fontWeight: '600'}}>✅ Enrolled</span>
                </div>
                <button 
                  className="btn btn-outline"
                  onClick={() => navigate('/dashboard')}
                  style={{width: '100%'}}
                >
                  📊 View in Dashboard
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {enrollment && (
        <div style={progressCardStyle} className="fade-in">
          <h3 style={{fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem'}}>
            📈 Your Progress
          </h3>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
            <span>Course Completion</span>
            <span style={{fontSize: '1.125rem', fontWeight: '700'}}>{enrollment.progress}%</span>
          </div>
          <div style={{
            width: '100%',
            height: '12px',
            backgroundColor: 'rgba(255, 255, 255, 0.3)',
            borderRadius: '9999px',
            overflow: 'hidden'
          }}>
            <div style={{
              height: '100%',
              backgroundColor: 'white',
              width: `${enrollment.progress}%`,
              borderRadius: '9999px',
              transition: 'width 0.5s ease-in-out'
            }}></div>
          </div>
          {enrollment.progress === 100 && (
            <div style={{marginTop: '1rem', textAlign: 'center'}}>
              <span style={{fontSize: '1.5rem'}}>🎉</span>
              <span style={{marginLeft: '0.5rem', fontWeight: '600'}}>Congratulations! Course completed!</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CourseDetail;