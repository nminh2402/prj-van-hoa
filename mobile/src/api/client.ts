import axios from 'axios';
import { Platform } from 'react-native';

// Dùng localhost kết hợp `adb reverse tcp:5000 tcp:5000` để chạy được cả trên thiết bị thật lẫn Emulator
export const API_BASE_URL =
  Platform.select({
    android: 'http://localhost:5000/api/v1',
    ios: 'http://localhost:5000/api/v1',
    default: 'http://localhost:5000/api/v1',
  }) || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Interceptor log & xử lý token
apiClient.interceptors.request.use(
  async config => {
    // Có thể gắn token Firebase Auth tại đây
    return config;
  },
  error => Promise.reject(error)
);

apiClient.interceptors.response.use(
  response => response.data,
  error => {
    console.log('[API Error]', error.response?.data || error.message);
    return Promise.reject(error.response?.data || error);
  }
);
