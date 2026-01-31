import axios, { AxiosError, type AxiosInstance } from "axios";

const getToken = () => {
    return localStorage.getItem("access_token")
}

const toolboxEngineAPI: AxiosInstance = axios.create({
    baseURL: 'http://localhost:3003',
    timeout: 3000,
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
});

toolboxEngineAPI.interceptors.response.use(
    (response) => response, // pass through successful responses
    (error: AxiosError) => {
        if (error.response?.status === 401) {
            // Clear token from localStorage
            localStorage.removeItem("access_token");

            // Redirect to login page
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export { toolboxEngineAPI };