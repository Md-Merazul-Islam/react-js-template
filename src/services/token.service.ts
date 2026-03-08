import client from "@/api/client";

export const refreshToken = async () => {
  const res = await client.post("/auth/token/refresh/");
  if (res.data?.access) {
    localStorage.setItem("accessToken", res.data.access);
  }
};
