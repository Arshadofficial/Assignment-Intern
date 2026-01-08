import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fetchComponents = async () => {
  try {
    const response = await api.get('/components');
    return response.data;
  } catch (error) {
    console.error('Error fetching components:', error);
    throw error;
  }
};

export const saveComponents = async (data) => {
  try {
    const response = await api.post('/components', data);
    return response.data;
  } catch (error) {
    console.error('Error saving components:', error);
    throw error;
  }
};

export default api;
