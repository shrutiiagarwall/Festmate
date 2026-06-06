// Auth helper utilities
const USER_KEY = 'festmate_user'

export const saveUser = (userData) => {
  localStorage.setItem(USER_KEY, JSON.stringify(userData))
}

export const loadUser = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || 'null')
  } catch {
    return null
  }
}

export const clearUser = () => {
  localStorage.removeItem(USER_KEY)
}

export const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export const validatePassword = (password) => {
  return password && password.length >= 6
}
