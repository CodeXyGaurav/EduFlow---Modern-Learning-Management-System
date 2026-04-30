import React from 'react';

const CourseCard = ({ course, onEnroll, isEnrolled = false, enrollment = null }) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const cardStyle = {
    background: 'white', borderRadius: '1rem', padding: '1.5rem',
    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    border: '1px solid #e5e7eb', transition: 'all 0.3s ease-in-out',
    cursor: 'pointer', position: 'relative', overflow: 'hidden',
    ...(isHovered ? { transform: 'translateY(-4px)', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' } : {})
  };

  return (
    <div className="fade-in" style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px',
        background: 'linear-gradient(90deg, #4f46e5, #7c3aed, #ec4899)' }} />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#111827', marginBottom: '0.5rem', lineHeight: '1.4' }}>
            {course.title}
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#9ca3af' }}>
            <span>📚</span><span>Course ID: {course.id}</span>
          </div>
        </div>
        <span style={{
          padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: '600',
          backgroundColor: isEnrolled ? '#dcfce7' : '#dbeafe',
          color: isEnrolled ? '#166534' : '#1e40af'
        }}>
          {isEnrolled ? '✅ Enrolled' : '🎯 Available'}
        </span>
      </div>

      <p style={{ color: '#6b7280', marginBottom: '1.5rem', lineHeight: '1.6', fontSize: '0.875rem' }}>
        {course.description}
      </p>

      {isEnrolled && enrollment && (
        <div style={{ marginTop: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>
            <span style={{ color: '#374151' }}>📈 Progress</span>
            <span style={{ color: '#059669', fontWeight: '600' }}>{enrollment.progress}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${enrollment.progress}%` }} />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#9ca3af' }}>
          <span>👨‍🏫</span><span>Instructor ID: {course.instructorId}</span>
        </div>
        {!isEnrolled && (
          <button className="btn btn-primary"
            onClick={(e) => { e.stopPropagation(); onEnroll(course.id); }}
            style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
          >
            🚀 Enroll Now
          </button>
        )}
      </div>
    </div>
  );
};

export default CourseCard;
