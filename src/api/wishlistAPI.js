import api from './axios.js'

const handleError = (err) => {
  const message = err.response?.data?.message || err.message || 'Something went wrong.'
  throw new Error(message)
}

export const getWishlist = async () => {
  try {
    const res = await api.get('/wishlist')
    return res.data.data
  } catch (err) { handleError(err) }
}

export const addToWishlist = async (item) => {
  try {
    const res = await api.post('/wishlist/add', item)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const removeFromWishlist = async (vendorId) => {
  try {
    const res = await api.delete(`/wishlist/${vendorId}`)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const checkWishlist = async (vendorId) => {
  try {
    const res = await api.get(`/wishlist/check/${vendorId}`)
    return res.data.data.inWishlist  // boolean
  } catch (err) { handleError(err) }
}
