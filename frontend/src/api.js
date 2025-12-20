import axios from "axios";

const api = axios.create({
  baseURL: "https://flipr-backend.onrender.com"
});

export default api;
