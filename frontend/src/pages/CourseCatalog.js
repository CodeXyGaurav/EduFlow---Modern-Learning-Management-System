import React, { useState, useEffect } from 'react';
import { courseAPI } from '../api/course';
import { enrollmentAPI } from '../api/enrollment';
import CourseCard from '../components/CourseCard';

const CourseCatalog = () => {
  const [courses, setCourses] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3000);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [coursesData, enrollmentsData] = await Promise.all([
        courseAPI.getAllCourses(),
        enrollmentAPI.getMyEnrollments()
      ]);
      setCourses(coursesData);
      setEnrollments(enrollmentsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await enrollmentAPI.enrollInCourse(courseId);
      showToast('✅ Successfully enrolled in course!');
      fetchData();
    } catch (error) {
      alert('Failed to enroll in course');
    }
  };

  const isEnrolled = (courseId) => {
    return enrollments.some(enrollment => enrollment.courseId === courseId);
  };

  const getEnrollment = (courseId) => {
    return enrollments.find(enrollment => enrollment.courseId === courseId);
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterType === 'enrolled') {
      return matchesSearch && isEnrolled(course.id);
    } else if (filterType === 'available') {
      return matchesSearch && !isEnrolled(course.id);
    }
    return matchesSearch;
  });

  const containerStyle = {
    padding: '2rem 1rem',
    maxWidth: '1200px',
    margin: '0 auto',
    minHeight: '80vh'
  };

  const headerStyle = {
    textAlign: 'center',
    marginBottom: '3rem'
  };

  const titleStyle = {
    fontSize: '2.5rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '1rem'
  };

  const subtitleStyle = {
    color: '#6b7280',
    fontSize: '1.125rem',
    marginBottom: '2rem'
  };

  const filtersStyle = {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const searchInputStyle = {
    padding: '0.75rem 1rem',
    border: '2px solid #e5e7eb',
    borderRadius: '0.75rem',
    fontSize: '1rem',
    width: '300px',
    maxWidth: '100%'
  };

  const filterButtonStyle = (active) => ({
    padding: '0.5rem 1rem',
    border: active ? '2px solid #4f46e5' : '2px solid #e5e7eb',
    borderRadius: '0.75rem',
    backgroundColor: active ? '#4f46e5' : 'white',
    color: active ? 'white' : '#374151',
    cursor: 'pointer',
    fontSize: '0.875rem',
    fontWeight: '500',
    transition: 'all 0.2s ease-in-out'
  });

  const statsStyle = {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    marginBottom: '2rem',
    flexWrap: 'wrap'
  };

  const statCardStyle = {
    backgroundColor: 'white',
    padding: '1rem 1.5rem',
    borderRadius: '0.75rem',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    textAlign: 'center',
    minWidth: '120px'
  };

  const statNumberStyle = {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#4f46e5'
  };

  const statLabelStyle = {
    fontSize: '0.875rem',
    color: '#6b7280',
    marginTop: '0.25rem'
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={{textAlign: 'center', padding: '4rem'}}>
          <div className="loading-spinner" style={{width: '40px', height: '40px', margin: '0 auto 1rem'}}></div>
          <p style={{color: '#6b7280'}}>Loading courses...</p>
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
        <h1 style={titleStyle}>📚 Course Catalog</h1>
        <p style={subtitleStyle}>Discover and enroll in amazing courses</p>
        
        <div style={statsStyle}>
          <div style={statCardStyle}>
            <div style={statNumberStyle}>{courses.length}</div>
            <div style={statLabelStyle}>Total Courses</div>
          </div>
          <div style={statCardStyle}>
            <div style={statNumberStyle}>{enrollments.length}</div>
            <div style={statLabelStyle}>My Enrollments</div>
          </div>
          <div style={statCardStyle}>
            <div style={statNumberStyle}>{courses.length - enrollments.length}</div>
            <div style={statLabelStyle}>Available</div>
          </div>
        </div>

        <div style={filtersStyle}>
          <input
            type="text"
            placeholder="🔍 Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={searchInputStyle}
          />
          
          <button
            style={filterButtonStyle(filterType === 'all')}
            onClick={() => setFilterType('all')}
          >
            📋 All Courses
          </button>
          
          <button
            style={filterButtonStyle(filterType === 'available')}
            onClick={() => setFilterType('available')}
          >
            🎯 Available
          </button>
          
          <button
            style={filterButtonStyle(filterType === 'enrolled')}
            onClick={() => setFilterType('enrolled')}
          >
            ✅ Enrolled
          </button>
        </div>
      </div>
      
      {filteredCourses.length === 0 ? (
        <div style={{textAlign: 'center', padding: '4rem'}}>
          <div style={{fontSize: '4rem', marginBottom: '1rem'}}>📚</div>
          <h3 style={{color: '#374151', marginBottom: '0.5rem'}}>
            {searchTerm ? 'No courses found' : 'No courses available'}
          </h3>
          <p style={{color: '#6b7280'}}>
            {searchTerm ? 'Try adjusting your search terms' : 'Check back later for new courses'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1" style={{
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredCourses.map(course => (
            <CourseCard
              key={course.id}
              course={course}
              onEnroll={handleEnroll}
              isEnrolled={isEnrolled(course.id)}
              enrollment={getEnrollment(course.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CourseCatalog;