import api from './api'

export const authService = {
  getCsrfCookie: () => api.get('/sanctum/csrf-cookie'),
  
  register: (data) => api.post('/api/register', data),
  
  login: (credentials) => api.post('/api/login', credentials),
  
  logout: () => api.post('/api/logout'),
  
  getProfile: () => api.get('/api/user'),
}
