import axios from 'axios';
import appConfig from '../config/appConfig';

/**
 * Centralized Axios API Client (Phase 1)
 * All backend communication flows through this instance.
 */
const api = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: appConfig.requestTimeoutMs,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = {
      status: error?.response?.status ?? 0,
      message:
        error?.response?.data?.error?.message ||
        error?.response?.data?.message ||
        (error?.code === 'ECONNABORTED'
          ? 'The request timed out while contacting the backend server.'
          : 'Unable to reach the configured Flask API server.'),
      isNetworkError: !error?.response,
    };
    return Promise.reject(normalized);
  }
);

export default api;
