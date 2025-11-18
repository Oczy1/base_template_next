import axios from 'axios'

const BASE_URL =
    process.env.API_INTERNAL_URL || process.env.NEXT_PUBLIC_API_URL

export const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
    timeout: 20000,
})

export const get = <T = any>(url: string, cfg?: any) => api.get<T>(url, cfg).then(r => r.data);
export const post = <T = any>(url: string, data?: any, cfg?: any) => api.post<T>(url, data, cfg).then(r => r.data);
export const patch = <T = any>(url: string, data?: any, cfg?: any) => api.patch<T>(url, data, cfg).then(r => r.data);
export const del = <T = any>(url: string, cfg?: any) => api.delete<T>(url, cfg).then(r => r.data);