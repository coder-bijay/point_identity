import { serverConfig } from '@/server/config';
import axios from 'axios';

export const publicAxiosInstance = axios.create({
  baseURL: serverConfig.baseUrl,
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${process.env.API_KEY}`,
  },
});

export const protectedAxiosInstance = axios.create({
  baseURL: serverConfig.baseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});
