// 📁 frontend/src/services/adminService.ts

/**
 * 📌 SERVICIO DE ADMIN
 * 
 * Maneja todas las operaciones del panel admin:
 * - Dashboard (stats, pedidos recientes)
 * - Productos (listar, actualizar, eliminar)
 * - Pedidos (listar, cambiar estado)
 * 
 * ✅ Buenas prácticas:
 * - Tipado fuerte con TypeScript
 * - Separación de responsabilidades
 * - Reutilizable
 * 
 * 🆕 Soporte para packs promocionales (packPrice, packQuantity)
 * 🆕 Soporte para recortes de imagen (crops)
 * 🆕 Fix: deleteProduct y updateProduct usan /products/:id
 * 🔧 Product y CropData ahora viven en `types/index.ts` (fuente única)
 *    y se re-exportan acá para mantener compatibilidad de imports.
 */

import api from './api';
import type { Product, CropData } from '../types';

// Re-export para mantener compatibilidad con imports existentes
// (antes Product y CropData vivían acá; ahora viven en types/index.ts)
export type { Product, CropData };

// =============================================
// 📋 INTERFACES
// =============================================

export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  pendingOrders: number;
  monthlySales: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  total: number;
  status: string;
  createdAt: string;
  user_name: string;
  user_email: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// =============================================
// 📦 SERVICIO
// =============================================

export const adminService = {
  // =============================================
  // DASHBOARD
  // =============================================
  
  async getStats(): Promise<DashboardStats> {
    const response = await api.get('/admin/stats');
    return response.data.data;
  },

  async getRecentOrders(limit: number = 5): Promise<Order[]> {
    const response = await api.get(`/admin/orders/recent?limit=${limit}`);
    return response.data.data;
  },

  // =============================================
  // PRODUCTOS (Admin)
  // =============================================
  
  async getProducts(page: number = 1, limit: number = 10, search?: string): Promise<PaginatedResponse<Product>> {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    if (search) params.append('search', search);
    
    const response = await api.get(`/admin/products?${params.toString()}`);
    console.log('📦 AdminService - Respuesta completa:', response.data);
    
    const rawData = response.data.data;
    return {
      data: rawData.products || [],
      pagination: rawData.pagination || { total: 0, page: 1, limit: 10, totalPages: 0 }
    };
  },

  async deleteProduct(id: string): Promise<void> {
    await api.delete(`/products/${id}`);
  },

  async updateProduct(id: string, data: Partial<Product>): Promise<Product> {
    const response = await api.put(`/products/${id}`, data);
    return response.data.data;
  },

  // =============================================
  // PEDIDOS (Admin)
  // =============================================
  
  async getOrders(page: number = 1, limit: number = 10, status?: string): Promise<PaginatedResponse<Order>> {
    const params = new URLSearchParams();
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    if (status) params.append('status', status);
    
    const response = await api.get(`/admin/orders?${params.toString()}`);
    const rawData = response.data.data;
    return {
      data: rawData.orders || [],
      pagination: rawData.pagination || { total: 0, page: 1, limit: 10, totalPages: 0 }
    };
  },

  async updateOrderStatus(orderId: string, status: string): Promise<Order> {
    const response = await api.put(`/admin/orders/${orderId}/status`, { status });
    return response.data.data;
  },
};