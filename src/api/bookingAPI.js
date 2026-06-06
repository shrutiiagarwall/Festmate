import api from './axios.js'

const handleError = (err) => {
  const message = err.response?.data?.message || err.message || 'Something went wrong.'
  throw new Error(message)
}

export const createBooking = async (data) => {
  try {
    const res = await api.post('/bookings', data)
    return res.data.data
  } catch (err) { handleError(err) }
}

export const getBookings = async () => {
  try {
    const res = await api.get('/bookings')
    return res.data.data
  } catch (err) { handleError(err) }
}

export const getBooking = async (bookingId) => {
  try {
    const res = await api.get(`/bookings/${bookingId}`)
    return res.data.data
  } catch (err) { handleError(err) }
}
