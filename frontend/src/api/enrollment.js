import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || '';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const enrollmentAPI = {
  enrollInCourse: async (courseId) => {
    const response = await axios.post(`${BASE_URL}/api/enrollments/enroll/${courseId}`, {}, { headers: getAuthHeader() });
    return response.data;
  },
  getMyEnrollments: async () => {
    const response = await axios.get(`${BASE_URL}/api/enrollments/my-enrollments`, { headers: getAuthHeader() });
    return response.data;
  },
  updateProgress: async (enrollmentId, progress) => {
    const response = await axios.put(`${BASE_URL}/api/enrollments/${enrollmentId}/progress`, { progress }, { headers: getAuthHeader() });
    return response.data;
  },
  unenroll: async (enrollmentId) => {
    const response = await axios.delete(`${BASE_URL}/api/enrollments/${enrollmentId}`, { headers: getAuthHeader() });
    return response.data;
  }
};
