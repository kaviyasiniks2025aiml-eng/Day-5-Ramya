
import axios from "axios";

const ALLOWED_DOMAIN =
  "jsonplaceholder.typicode.com";

const axiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Domain allowlisting
axiosInstance.interceptors.request.use(
  (config) => {
    const requestURL = new URL(
      config.url || "",
      config.baseURL
    );

    if (requestURL.hostname !== ALLOWED_DOMAIN ||
        requestURL.protocol !== "https:") {
      throw new Error("Domain not allowed!");
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
