import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, 
  timeout: 10000,
});

export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

export default api;
