import axios from 'axios'

export const api = axios.create({
  baseURL: '/',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 20000,
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Normalize error
    const message = err?.response?.data?.message || err.message || 'Request failed'
    return Promise.reject(new Error(message))
  }
)
