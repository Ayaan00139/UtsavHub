import axios from 'axios';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import { tokenStore } from './components/tokenStore.ts';
import { API_BASE_URL } from './config/api.ts';
import './index.css';

// send cookies (request token) with every axios request
axios.defaults.withCredentials = true;


function setAuthHeader(config: any, token: string) {
  if (config.headers && typeof config.headers.set === 'function') {
    config.headers.set('Authorization', `Bearer ${token}`);
  } else {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
}

// sets token to every axios req
axios.interceptors.request.use((config) => {
  const token = tokenStore.getToken();
  if (token) {
    setAuthHeader(config, token);
  }
  return config;
});

let access: string | undefined | null | any

// Gets the access token

async function getNewToken() {
  if (!access) {
    access = (async () => {
      try {
        console.log('new token generating');
        const res = await axios.post(`${API_BASE_URL}/user/genToken`);
        const newToken = res.data?.accessToken;

        if (newToken) {
          tokenStore.saveToken(newToken);
        }
        return newToken;
      } catch (err) {
        tokenStore.clearToken();
        throw err;
      } finally {
        access = null; // Clear it when done so future refreshes can run
      }
    })();
  }
  return await access;
}

// this code take any axios req and if there is a token error retires it after generating a new token?
axios.interceptors.response.use(
(response) => response, // If successful, just return it
  async (error) => {
    const originalRequest = error.config;

    const isAuthRoute =
      originalRequest?.url?.includes('/user/genToken') ||
      originalRequest?.url?.includes('/user/login') ||
      originalRequest?.url?.includes('/user/signup');

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !isAuthRoute) {
      originalRequest._retry = true;

      const newToken = await getNewToken();
      if (newToken) {
        setAuthHeader(originalRequest, newToken);
        return axios(originalRequest); // Retry the original request
      }
    }
    throw error; // Otherwise, pass the error normally
  }
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);