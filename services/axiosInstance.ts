// In a separate file, e.g., services/axiosInstance.js
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://randomuser.me/api", // Your API's base URL
  headers: {
    "Content-Type": "application/json",
    // Add other common headers here
  },
  timeout: 5000, // Optional: Set a request timeout
});

export default axiosInstance;
