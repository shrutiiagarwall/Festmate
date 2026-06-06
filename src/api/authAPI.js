import api from './axios.js'

const handleError = (err) => {
  const message = err.response?.data?.message || err.message || 'Something went wrong.'
  throw new Error(message)
}

export const register = async (data) => {
  try {
    const res = await api.post('/auth/register', data)
    return res.data.data // { token, user }
  } catch (err) { handleError(err) }
}

export const login = async (data) => {
  try {
    const res = await api.post('/auth/login', data)
    return res.data.data // { token, user }
  } catch (err) { handleError(err) }
}

export const getMe = async () => {
  try {
    const res = await api.get('/auth/me')
    return res.data.data // user object
  } catch (err) { handleError(err) }
}

export const updateProfile = async (data) => {
  try {
    const res = await api.put('/auth/profile', data)
    return res.data.data // updated user
  } catch (err) { handleError(err) }
}
