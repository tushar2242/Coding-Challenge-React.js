// src/api/api.ts
import axios, { type AxiosInstance } from "axios";

const api: AxiosInstance = axios.create({
    baseURL: "https://www.googleapis.com/books/v1",
    headers: {
        "Content-Type": "application/json",
    },
});

export async function get<T>(endpoint: string, params?: any): Promise<T> {
    const response = await api.get<T>(endpoint, { params });
    return response.data;
}

export async function post<T>(endpoint: string, data: any): Promise<T> {
    const response = await api.post<T>(endpoint, data);
    return response.data;
}

const Api = { get, post };

export default Api;
