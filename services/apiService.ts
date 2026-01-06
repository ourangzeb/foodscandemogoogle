import { User, UserRole, OrderStatus } from '../types';

// Updated to standard Spring Boot default port
const BASE_URL = 'http://localhost:8080/api/v1';

class ApiService {
  private async request(endpoint: string, options: RequestInit = {}) {
    const token = localStorage.getItem('foodscan_token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    };

    try {
      const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'API request failed');
      return data;
    } catch (error) {
      console.error(`API Error (${endpoint}):`, error);
      throw error;
    }
  }

  // Auth Endpoints
  auth = {
    login: (credentials: any) => this.request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    register: (userData: any) => this.request('/auth/signup/register', { method: 'POST', body: JSON.stringify(userData) }),
    me: () => this.request('/auth/me'),
    logout: () => this.request('/auth/logout', { method: 'POST' }),
  };

  // Dashboard Endpoints
  dashboard = {
    getTotalSales: (firstDate: string, lastDate: string) => 
      this.request(`/admin/dashboard/total-sales?first_date=${firstDate}&last_date=${lastDate}`),
    getTotalOrders: (firstDate: string, lastDate: string) => 
      this.request(`/admin/dashboard/total-orders?first_date=${firstDate}&last_date=${lastDate}`),
    getTotalCustomers: (firstDate: string, lastDate: string) => 
      this.request(`/admin/dashboard/total-customers?first_date=${firstDate}&last_date=${lastDate}`),
    getTotalMenuItems: (firstDate: string, lastDate: string) => 
      this.request(`/admin/dashboard/total-menu-items?first_date=${firstDate}&last_date=${lastDate}`),
    getSalesSummary: (firstDate: string, lastDate: string) => 
      this.request(`/admin/dashboard/sales-summary?first_date=${firstDate}&last_date=${lastDate}`),
    getFeaturedItems: () => this.request('/admin/dashboard/featured-items'),
    getPopularItems: () => this.request('/admin/dashboard/popular-items'),
  };

  // Items Endpoints
  items = {
    getAll: () => this.request('/admin/item'),
    getById: (id: string) => this.request(`/admin/item/${id}`),
    create: (item: any) => this.request('/admin/item', { method: 'POST', body: JSON.stringify(item) }),
    update: (id: string, item: any) => this.request(`/admin/item/${id}`, { method: 'PUT', body: JSON.stringify(item) }),
    delete: (id: string) => this.request(`/admin/item/${id}`, { method: 'DELETE' }),
    getCategories: () => this.request('/admin/item-category'),
  };

  // KDS Endpoints
  kds = {
    getOrders: () => this.request('/admin/kds-order'),
    updateStatus: (id: string, status: OrderStatus) => 
      this.request(`/admin/kds-order/${id}/change-status`, { method: 'POST', body: JSON.stringify({ status }) }),
  };

  // Customer/Public Endpoints
  public = {
    getSettings: () => this.request('/frontend/setting'),
    getMenu: () => this.request('/frontend/item'),
    placeOrder: (order: any) => this.request('/table/dining-order', { method: 'POST', body: JSON.stringify(order) }),
  };
}

export const api = new ApiService();
