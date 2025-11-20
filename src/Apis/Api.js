import axios from "axios";
import { toast } from "react-toastify";

// Base URL from environment
const baseURL = import.meta.env.VITE_BASEURL;

// Axios Interceptor for handling 401 errors
axios.interceptors.response.use(
  (response) => response, // Success case: return response as is
  (error) => {
    if (error.response && [401, 403].includes(error.response.status)) {

      toast.error("To continue using this feature, please log in again.");


      // 401 Unauthorized: Trigger logout
      setTimeout(() => {
        localStorage.removeItem('UserToken');
        localStorage.removeItem('persist:root');
        localStorage.removeItem('userRole');
        localStorage.removeItem('UserId');
        window.location.href = '/login';
      }, 2500)
      // Delay to let user see the toast // Adjust the login route as per your app
      // Optionally show a toast notification
      // toast.error('Session expired. Please log in again.');
    }
    return Promise.reject(error); // Pass error to caller
  }
);

const Api = {
  get: async (url, params) => {
    try {
      let newurl = baseURL + url; // Fixed: Use newurl for consistency
      const response = await axios.get(newurl, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  post: async (url, data, params) => {
    try {
      let newurl = baseURL + url;
      console.log("newurl", newurl);
      console.log("data", data);
      const response = await axios.post(newurl, data, { params });
      console.log("response", response.data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  put: async (url, data, params) => {
    try {
      let newurl = baseURL + url; // Fixed: Use newurl for consistency
      const response = await axios.put(newurl, data, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  delete: async (url, params) => {
    try {
      let newurl = baseURL + url; // Fixed: Use newurl for consistency
      const response = await axios.delete(newurl, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  getWithtoken: async (url) => {
    try {
      let newurl = baseURL + url;
      const Token = localStorage.getItem('UserToken');
      let config = {
        headers: {
          Authorization: 'Bearer ' + Token,
        },
      };
      const response = await axios.get(newurl, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },


  
  postWithtoken: async (url, params) => {
    try {
      let newurl = baseURL + url;
      const Token = localStorage.getItem('UserToken');
      let config = {
        headers: {
          Authorization: 'Bearer ' + Token,
        },
      };
      const response = await axios.post(newurl, params, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  postWithHeavyData: async (url, formData, onUploadProgress) => {
    try {
      const response = await axios.post(url, formData, {
        headers: {
          Authorization: 'Bearer ' + Token,
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress, // yahi important part hai
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },


  putWithtoken: async (url, params) => {
    try {
      let newurl = baseURL + url;
      const Token = localStorage.getItem('UserToken');
      let config = {
        headers: {
          Authorization: 'Bearer ' + Token, // Fixed: Added 'Bearer' for consistency
        },
      };
      const response = await axios.put(newurl, params, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  deleteWithtoken: async (url) => {
    try {
      let newurl = baseURL + url;
      const Token = localStorage.getItem('UserToken');
      let config = {
        headers: {
          Authorization: 'Bearer ' + Token,
        },
      };
      const response = await axios.delete(newurl, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  patchWithtoken: async (url, params) => {
    try {
      let newurl = baseURL + url;
      const Token = localStorage.getItem('UserToken');
      let config = {
        headers: {
          Authorization: 'Bearer ' + Token,
        },
      };
      const response = await axios.patch(newurl, params, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },



  // only for change password with token
  changePasswordWithToken: async (url, params) => {
    try {
      let newurl = baseURL + url;
      const Token = localStorage.getItem('changePasswordToken');
      let config = {
        headers: {
          Authorization: 'Bearer ' + Token,
        },
      };
      const response = await axios.post(newurl, params, config);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

};





export default Api;