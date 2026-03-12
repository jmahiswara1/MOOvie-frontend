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
      
      // Jangan hard-redirect jika endpoint yang gagal adalah cek sesi (/api/user)
      // karena ini wajar (user guest yang buka Home page).
      // Hanya redirect jika 401 berasal dari endpoint auth-protected lainnya (movie/watchlist).
      if (error.config.url !== '/api/user' && window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api
