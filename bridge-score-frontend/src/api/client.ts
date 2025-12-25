import axios from 'axios';

const baseURL =
  (import.meta as any).env?.VITE_API_BASE_URL ??
  'http://localhost:4001/api';

export const api = axios.create({
  baseURL,
  timeout: 10_000
});

