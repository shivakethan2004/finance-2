import {
  LoginFormValues,
  SignupFormValues,
  RegistrationTypeValues,
  ForgotPasswordFormValues,
  ResetPasswordFormValues,
} from "../validations/auth";
import apiClient from "./apiClient";
import Cookies from "js-cookie";

export const authService = {
  // Register a new user
  register: async (data: SignupFormValues & RegistrationTypeValues) => {
    const response = await apiClient.post("/api/user/register/", {
      username: data.username,
      email: data.email,
      password1: data.password1,
      password2: data.password2,
      registration_type: data.registration_type,
      terms_accepted: true,
    });
    return response.data;
  },

  // Login user
  login: async (data: LoginFormValues) => {
    const response = await apiClient.post("/api/user/login/", {
      email: data.email,
      password: data.password,
    });
    if (response.data.access_token) {
      Cookies.set("registration_type", response.data.registration_type);
      Cookies.set("role", response.data.role);
      Cookies.set("is_onboarded", response.data.is_onboarded);
      Cookies.set("access_token", response.data.access_token);
      Cookies.set("refresh_token", response.data.refresh_token);
    }
    return response.data;
  },

  // Logout user
  logout: async () => {
    const response = await apiClient.post("/api/user/logout/");
    return response.data;
  },


  // Request password reset
  requestPasswordReset: async (data: ForgotPasswordFormValues) => {
    const response = await apiClient.post("/api/user/password/reset/", {
      email: data.email,
    });
    return response.data;
  },

  // Reset password with token
  resetPassword: async (
    data: ResetPasswordFormValues,
    uid: string,
    token: string
  ) => {
    const response = await apiClient.post(
      `/api/user/password/reset/confirm/${uid}/${token}/`,
      {
        uid,
        token,
        new_password1: data.new_password1,
        new_password2: data.new_password2,
      }
    );
    return response.data;
  },

  // Refresh token
  refreshToken: async () => {
    const response = await apiClient.post("/api/user/token/refresh/");
    return response.data;
  },

  // Create company
  createCompany: async (formData: FormData) => {
    const response = await apiClient.post("/api/companies/create/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
};
