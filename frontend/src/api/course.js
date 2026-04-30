import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || '';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const courseAPI = {
  getAllCourses: async () => {
    const response = await axios.get(`${BASE_URL}/api/courses`, { headers: getAuthHeader() });
    return response.data;
  },
  getCourseById: async (id) => {
    const response = await axios.get(`${BASE_URL}/api/courses/${id}`, { headers: getAuthHeader() });
    return response.data;
  },
  createCourse: async (courseData) => {
    const response = await axios.post(`${BASE_URL}/api/courses`, courseData, { headers: getAuthHeader() });
    return response.data;
  },
  updateCourse: async (id, courseData) => {
    const response = await axios.put(`${BASE_URL}/api/courses/${id}`, courseData, { headers: getAuthHeader() });
    return response.data;
  },
  deleteCourse: async (id) => {
    const response = await axios.delete(`${BASE_URL}/api/courses/${id}`, { headers: getAuthHeader() });
    return response.data;
  }
};
