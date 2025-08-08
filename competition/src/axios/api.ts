import axios, { type AxiosInstance, AxiosRequestConfig } from 'axios';

import config from '@/common/config/config';

class Api {
  instance: AxiosInstance;
  constructor() {
    this.instance = axios.create({
      baseURL: config.apiURL,
      timeout: 10_000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
    this.instance.interceptors.response.use(
      (response) => {
        if (response.data.data) return response.data.data;
        return response.data;
      },
      (error) => {
        return Promise.reject(error);
      },
    );
  }

  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    return (await this.instance.get<T>(`${url}`, config)) as T;
  }

  public async post<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    return await this.instance.post<T>(url, data, config);
  }

  public async put<T>(url: string, data?: any, config?: AxiosRequestConfig) {
    return await this.instance.put<T>(url, data, config);
  }

  public async patch<T>(url: string, data: any, config?: AxiosRequestConfig) {
    return await this.instance.patch<T>(url, data, config);
  }

  public async delete(url: string, config?: AxiosRequestConfig) {
    return await this.instance.delete(url, config);
  }
}
const api = new Api();
export default api;
