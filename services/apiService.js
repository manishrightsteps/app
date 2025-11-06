import axios from 'axios';
import config from './config.js';

const apiClient = axios.create({
  baseURL: config.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => {
    const { data } = response;
    if (data.success) {
      return data;
    } else {
      throw new Error(data.message || 'API request failed');
    }
  },
  (error) => {
    if (error.response && error.response.data) {
      const errorData = error.response.data;
      throw new Error(errorData.message || 'API request failed');
    }
    throw error;
  }
);

const apiRequest = async (endpoint, options = {}) => {
  const response = await apiClient({
    url: endpoint,
    ...options,
  });
  
  return response;
};

export const healthService = {
  basicHealthCheck: () => apiRequest('/v1/health'),
  detailedHealthCheck: () => apiRequest('/v1/health/detailed'),
  readinessProbe: () => apiRequest('/v1/health/ready'),
  livenessProbe: () => apiRequest('/v1/health/live'),
  databaseHealthCheck: () => apiRequest('/v1/health/database'),
  systemStats: () => apiRequest('/v1/health/system'),
  systemHealthStatus: (page = 1, limit = 20) => apiRequest(`/v1/health/status?page=${page}&limit=${limit}`),
};

export const serverService = {
  getServerInfo: () => apiRequest(''),
};

export default {
  healthService,
  serverService,
};