import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
} from "axios";
import { useAuthStore } from "../store/authStore";
import { apiConfig } from "../config";
import Cookies from "js-cookie";

const apiClient: AxiosInstance = axios.create(apiConfig);

apiClient.interceptors.request.use(
  (config) => {
    const accessToken =
      Cookies.get("access_token") || Cookies.get("accessToken");

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else {
      const auth = useAuthStore.getState().user;

      if (auth?.access_token) {
        config.headers.Authorization = `Bearer ${auth.access_token}`;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        await refreshToken();

        return apiClient(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

async function refreshToken() {
  try {
    await apiClient.post("/api/user/token/refresh/");

    return true;
  } catch (error) {
    console.error("Failed to refresh token:", error);
    throw error;
  }
}

export default apiClient;
