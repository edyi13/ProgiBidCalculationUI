import axios from "axios";

const client = axios.create({
  baseURL: "http://development-netapi.eba-fw3dbfjt.us-east-1.elasticbeanstalk.com",
  timeout: 10000,
});

client.interceptors.request.use((cfg) => {
  cfg.headers["Content-Type"] = "application/json";
  return cfg;
});

client.interceptors.response.use(
  (r) => r,
  (err) => {
    const msg = err.response?.data?.title || err.message || "Request failed";
    return Promise.reject(new Error(msg));
  }
);

export default client;
