import axios from 'axios';

const API_URL = '/api/enrollments';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const enrollmentAPI = {
  enrollInCourse: async (courseId) => {
    const response = await axios.post(`${API_URL}/enroll/${courseId}`, {}, { headers: getAuthHeader() });
    return response.data;
  },
  getMyEnrollments: async () => {
    const response = await axios.get(`${API_URL}/my-enrollments`, { headers: getAuthHeader() });
    return response.data;
  },
  updateProgress: async (enrollmentId, progress) => {
    const response = await axios.put(`${API_URL}/${enrollmentId}/progress`, { progress }, { headers: getAuthHeader() });
    return response.data;
  },
  unenroll: async (enrollmentId) => {
    const response = await axios.delete(`${API_URL}/${enrollmentId}`, { headers: getAuthHeader() });
    return response.data;
  }
};
