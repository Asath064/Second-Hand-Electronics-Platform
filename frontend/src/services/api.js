import axios from 'axios';

// Base Axios instance for connecting to the Spring Boot backend.
// Base URL will be pointed to the deployed Render backend in production.
const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api',
});

// Individual service files (productService.js, authService.js, etc.)
// will be added here in future prompts.

export default api;
