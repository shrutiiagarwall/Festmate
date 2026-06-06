import api from './axios.js'

const handleError = (err) => {
  const message = err.response?.data?.message || err.message || 'Something went wrong.'
  throw new Error(message)
}

export const getAllVendors = async (params = {}) => {
  try {
    const res = await api.get('/vendors', { params })
    return res.data.data
  } catch (err) { handleError(err) }
}

export const getVendorById = async (id) => {
  try {
    const res = await api.get(`/vendors/${id}`)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const getVendorsByCategory = async (cat) => {
  try {
    const res = await api.get(`/vendors/category/${cat}`)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const searchVendors = async (q, city, budget) => {
  try {
    const res = await api.get('/vendors', { params: { q, city, budget } })
    return res.data.data
  } catch (err) { handleError(err) }
}
