
import client from "@/api/client";
interface RegisterPayload {
  full_name: string;
  email: string;
  phone_number: string;
  password: string;
}

interface RegisterResponse {
  success: boolean;
  message: string;
}
interface OTPVerifyPayload {
  email: string;
  otp: string;
}

interface OTPVerifyResponse {
  success: boolean;
  message: string;
  access?: string;
  refresh?: string;
}

interface LoginPayload {
  identifier: string;
  password: string;
}

interface LoginResponse {
  access: string;
  refresh: string;
}

// register 
export const register = async (data: RegisterPayload): Promise<RegisterResponse> => {
  const res = await client.post("/auth/register/", data);
  if (res.data.success) {
    return res.data;
  } else {
    throw new Error(res.data.message || "Register failed");
  }
}

// Otp verify
export const verifyOTP = async (data: OTPVerifyPayload): Promise<OTPVerifyResponse> => {
  const res = await client.post("/auth/otp/verify/", data);
  if (res.data.success) {
    return res.data;
  } else {
    throw new Error(res.data.message || "OTP verification failed");
  }
}

// Login
export const login = async (data: LoginPayload): Promise<LoginResponse> => {
  const res = await client.post("/auth/login/", data);
  if (res.data.success) {
    return res.data.data;
  } else {
    throw new Error(res.data.message || "Login failed");
  }
};
