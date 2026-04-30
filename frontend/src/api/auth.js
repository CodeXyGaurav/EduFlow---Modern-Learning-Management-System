import axios from 'axios';

const API_URL = '/api/auth';

export const authAPI = {
  login: async (email, password) => {
    const response = await axios.post(`${API_URL}/signin`, { email, password });
    return response.data;
  },
  register: async (name, email, password) => {
    const response = await axios.post(`${API_URL}/signup`, { name, email, password });
    return response.data;
  }
};
