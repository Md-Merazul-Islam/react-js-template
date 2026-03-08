import client from "./client";
import { refreshToken } from "@/services/token.service";

let isRefreshing = false;
let queue: (() => void)[] = [];

client.interceptors.response.use(
  res => res,
  async error => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      return new Promise((resolve, reject) => {
        queue.push(() => {
          client(originalRequest)
            .then(resolve)
            .catch(reject);
        });

        if (!isRefreshing) {
          isRefreshing = true;
          refreshToken()
            .then(() => {
              queue.forEach(cb => cb());
              queue = [];
            })
            .catch(() => {
              window.location.href = "/login";
            })
            .finally(() => {
              isRefreshing = false;
            });
        }
      });
    }

    return Promise.reject(error);
  }
);
