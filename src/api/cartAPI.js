import api from './axios.js'

const handleError = (err) => {
  const message = err.response?.data?.message || err.message || 'Something went wrong.'
  throw new Error(message)
}

export const getCart = async () => {
  try {
    const res = await api.get('/cart')
    return res.data.data
  } catch (err) { handleError(err) }
}

export const addToCart = async (item) => {
  try {
    const res = await api.post('/cart/add', item)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const removeFromCart = async (vendorId) => {
  try {
    const res = await api.delete(`/cart/${vendorId}`)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const clearCart = async () => {
  try {
    const res = await api.delete('/cart/clear')
    return res.data.data
  } catch (err) { handleError(err) }
}
