import axios from 'axios';
import { API_CONFIG } from './config';
import { mockService } from '../mocks/mockService';

const realApiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

realApiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

realApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const apiClient = {
  get: async (url, config = {}) => {
    if (API_CONFIG.useMock) {
      return handleMockRequest('get', url, null, config);
    }
    return realApiClient.get(url, config);
  },
  
  post: async (url, data, config = {}) => {
    if (API_CONFIG.useMock) {
      return handleMockRequest('post', url, data, config);
    }
    return realApiClient.post(url, data, config);
  },
  
  put: async (url, data, config = {}) => {
    if (API_CONFIG.useMock) {
      return handleMockRequest('put', url, data, config);
    }
    return realApiClient.put(url, data, config);
  },
  
  delete: async (url, config = {}) => {
    if (API_CONFIG.useMock) {
      return handleMockRequest('delete', url, null, config);
    }
    return realApiClient.delete(url, config);
  }
};

async function handleMockRequest(method, url, data, config) {
  try {
    // Парсим URL для определения эндпоинта
    const match = url.match(/\/(\w+)(?:\/(\d+))?/);
    const entity = match?.[1]; // users, posts и т.д.
    const id = match?.[2] ? parseInt(match[2]) : null;

    switch (method) {
      case 'get':
        if (entity === 'users') {
          if (id) {
            return await mockService.getUserById(id);
          }
          return await mockService.getUsers();
        }
        if (entity === 'posts') {
          return await mockService.getPosts();
        }
        break;
        
      case 'post':
        if (entity === 'users') {
          return await mockService.createUser(data);
        }
        if (entity === 'posts') {
          return await mockService.createPost(data);
        }
        break;
        
      case 'put':
        if (entity === 'users' && id) {
          return await mockService.updateUser(id, data);
        }
        break;
        
      case 'delete':
        if (entity === 'users' && id) {
          return await mockService.deleteUser(id);
        }
        break;
    }
    
    throw new Error(`Мок-запрос не реализован для ${method} ${url}`);
  } catch (error) {
    console.error('Mock request error:', error);
    throw error;
  }
}