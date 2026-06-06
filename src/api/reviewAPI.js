import api from './axios.js'

const handleError = (err) => {
  const message = err.response?.data?.message || err.message || 'Something went wrong.'
  throw new Error(message)
}

export const getReviewsByVendor = async (vendorId) => {
  try {
    const res = await api.get(`/reviews/vendor/${vendorId}`)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const submitReview = async (data) => {
  try {
    const res = await api.post('/reviews', data)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const getMyReviews = async () => {
  try {
    const res = await api.get('/reviews/my')
    return res.data.data
  } catch (err) { handleError(err) }
}
