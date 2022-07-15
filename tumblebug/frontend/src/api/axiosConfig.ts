import axios from 'axios'

// axios instance
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_DEV_API_BASE_URL,
  timeout: 5000
})

// interceptors
axios.interceptors.request.use(
  (config) => {

  return config
}, (error) => {

  return Promise.reject(error)
})

axios.interceptors.response.use(
  (config) => {

  return config
}, (error) => {

  return Promise.reject(error)
})

export default axiosInstance