import axios from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT_MS } from '../config';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json'
  }
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ??
      error.message ??
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export type ApiClient = typeof apiClient;

