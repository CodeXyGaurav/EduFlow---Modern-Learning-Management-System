import axios from 'axios';

// In production, REACT_APP_API_URL is set to the backend URL (e.g. https://your-app.onrender.com)
// In local dev, it is empty and the proxy in package.json forwards /api/* to localhost:8080
const BASE_URL = process.env.REACT_APP_API_URL || '';

export const authAPI = {
  login: async (email, password) => {
    const response = await axios.post(`${BASE_URL}/api/auth/signin`, { email, password });
    return response.data;
  },
  register: async (name, email, password) => {
    const response = await axios.post(`${BASE_URL}/api/auth/signup`, { name, email, password });
    return response.data;
  }
};
