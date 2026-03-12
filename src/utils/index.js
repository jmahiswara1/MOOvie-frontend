// frontend/src/utils/index.js

export const truncateText = (str, n) => {
  if (!str) return ''
  return str.length > n ? str.substr(0, n - 1) + '...' : str
}

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  // Return just the year for standard movie display
  return dateString.split('-')[0]
}

export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(String(email).toLowerCase())
}
