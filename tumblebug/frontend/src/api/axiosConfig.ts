import axios from 'axios'

/**
 * 
 * 因為我們的 production api 也會 host frontend; 所以 baseUrl 就是自己的 location.
 * 但是，如果未來有特定 api 的 location, 就應該採用
 * 
 */
const getBaseUrl = ():string =>{
  
  // if(import.meta.env.DEV)
  //   return import.meta.env.VITE_API_BASE_URL;
  
  if(true){
    // DS-intg usage: respect BASE_URL for all env. 
    // in dev mode, set BASE_URL as "http://localhost:4000" (absolute url)
    // return import.meta.env.VITE_API_BASE_URL ? import.meta.env.VITE_API_BASE_URL : window.origin;
    const uri = new URL(import.meta.env.VITE_API_BASE_URL,window.location.origin);
      uri.hash = window.location.hash;
      uri.search = window.location.search;
      uri.searchParams.delete('ns');
    return uri.toString();
  }
  
  // throw new Error("unknown env. please add new env.xxx first.")  
}

// axios instance
const axiosInstance = axios.create({
  baseURL: getBaseUrl(),
  timeout: 1000 * 600,
  headers: {'kubeflow-userid': 'fake user id'}
})

if(!import.meta.env.VITE_ENALBE_AUTH){
  axiosInstance.defaults.headers.post["kubeflow-userid"] = 'fake user';
  if(axiosInstance.defaults.headers.options)
    axiosInstance.defaults.headers.options["kubeflow-userid"] = 'faks user';

}

// interceptors
axiosInstance.interceptors.request.use(
  (config) => {
    if(!import.meta.env.VITE_ENALBE_AUTH){

      // console.log("... VITE_ENALBE_AUTH=false")
      // config.xsrfHeaderName ="X-XSRF-TOKEN"
      // config.xsrfCookieName = "XSRF-TOKEN"
      console.log("interceptor to add fake header")
      // config.headers.post["kubeflow-userid"] = "fake user"
    }

  return config
}, (error) => {

  return Promise.reject(error)
})

axiosInstance.interceptors.response.use(
  (config) => {

  return config
}, (error) => {

  return Promise.reject(error)
})

export default axiosInstance