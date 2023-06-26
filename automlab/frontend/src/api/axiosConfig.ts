import axios from 'axios'

/**
 * 
 * 因為我們的 production api 也會 host frontend; 所以 baseUrl 就是自己的 location.
 * 但是，如果未來有特定 api 的 location, 就應該採用
 * 
 */
const getBaseUrl = ():string => {
  
  if(import.meta.env.DEV)
    return import.meta.env.VITE_API_BASE_URL;
  
  if(import.meta.env.PROD){
    return import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL : window.origin;
  }
  
  throw new Error("unknown env. please add new env.xxx first.")  
}

// axios instance
const axiosInstance = axios.create({
  baseURL: getBaseUrl(),
  // Beaver 跟真實 k8s cluster 連線時，回應速度肯定多於 5 秒，所以我先改成 24 秒 timeout
  timeout: 240000 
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