import axios from 'axios'
import { getAuthToken } from '../utils/authStorage'

const apiClient = axios.create({
  baseURL: 'https://api.oluwasetemi.dev',
  timeout: 15_000,
})

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.data?.message) {
      return Promise.reject(new Error(error.response.data.message))
    }

    if (error.message) {
      return Promise.reject(new Error(error.message))
    }

    return Promise.reject(new Error('Something went wrong while contacting the server.'))
  },
)

export default apiClient
