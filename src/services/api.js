import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Dynamic import to avoid circular dependency
      import('../store/authStore').then(({ default: useAuthStore }) => {
        useAuthStore.getState().logout()
      })
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
