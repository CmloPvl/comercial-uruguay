// 📁 frontend/src/services/productService.ts

/**
 * 📌 SERVICIO DE PRODUCTOS
 * 
 * Maneja todas las operaciones relacionadas con productos.
 * 
 * ✅ Buenas prácticas:
 * - Separación de responsabilidades
 * - Manejo de errores con try/catch
 * - Tipado fuerte con TypeScript
 * - Sin logs innecesarios (solo en desarrollo)
 * 
 * 🆕 Soporte para packs promocionales (packPrice, packQuantity)
 * 🆕 Soporte para recortes de imagen (crops)
 * 🆕 Soporte para filtros: search + category + minPrice + maxPrice
 * 🆕 Eliminado `category` del tipo (el backend devuelve `category_name`)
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

export interface ProductsResponse {
  products: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CreateProductData {
  name: string;
  description: string;
  sku: string;
  categoryId: string | number;   // flexible: el form puede enviar number o string
  price: number;
  stock: number;
  images: string[];
  crops?: CropData[];             // 🆕
  isOnSale?: boolean;
  discount?: number;
  tags?: string[];
  variants?: string[];
  isActive?: boolean;
  destacado?: boolean;
  packPrice?: number | null;
  packQuantity?: number | null;
}

export interface GetProductsParams {
  category?: string;
  search?: string;
  minPrice?: number;              // 🆕
  maxPrice?: number;              // 🆕
  page?: number;
  limit?: number;
}

// =============================================
// 📦 SERVICIO
// =============================================

export const productService = {
  // =============================================
  // 📋 OBTENER TODOS LOS PRODUCTOS
  // =============================================
  async getProducts(params?: GetProductsParams): Promise<Product[]> {
    try {
      const queryParams = new URLSearchParams();
      if (params?.category) queryParams.append('category', params.category);
      if (params?.search) queryParams.append('search', params.search);
      // 🆕 Precios: solo agregar si son números válidos
      if (params?.minPrice !== undefined && params.minPrice !== null) {
        queryParams.append('minPrice', params.minPrice.toString());
      }
      if (params?.maxPrice !== undefined && params.maxPrice !== null) {
        queryParams.append('maxPrice', params.maxPrice.toString());
      }
      if (params?.page) queryParams.append('page', params.page.toString());
      if (params?.limit) queryParams.append('limit', params.limit.toString());

      const response = await api.get(`/products?${queryParams.toString()}`);

      if (Array.isArray(response.data)) {
        return response.data;
      }
      if (response.data?.success && Array.isArray(response.data.data)) {
        return response.data.data;
      }
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }

      console.warn('⚠️ [productService] Respuesta inesperada:', response.data);
      return [];
    } catch (error) {
      console.error('❌ [productService] Error al obtener productos:', error);
      throw error;
    }
  },

  // =============================================
  // ⭐ OBTENER PRODUCTOS DESTACADOS
  // =============================================
  async getFeatured(): Promise<Product[]> {
    try {
      const response = await api.get('/products/destacados');

      if (Array.isArray(response.data)) {
        return response.data;
      }
      if (response.data?.success && Array.isArray(response.data.data)) {
        return response.data.data;
      }
      if (Array.isArray(response.data?.data)) {
        return response.data.data;
      }

      console.warn('⚠️ [productService] Respuesta inesperada en getFeatured:', response.data);
      return [];
    } catch (error) {
      console.error('❌ [productService] Error al obtener destacados:', error);
      throw error;
    }
  },

  // =============================================
  // 👤 OBTENER PRODUCTO POR ID
  // =============================================
  async getProductById(id: string): Promise<Product> {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data.data;
    } catch (error) {
      console.error(`❌ [productService] Error al obtener producto ${id}:`, error);
      throw error;
    }
  },

  // =============================================
  // ✨ CREAR PRODUCTO
  // =============================================
  async createProduct(productData: CreateProductData): Promise<Product> {
    try {
      const payload = {
        ...productData,
        tags: productData.tags ? JSON.stringify(productData.tags) : '[]',
        variants: productData.variants ? JSON.stringify(productData.variants) : '[]',
      };

      const response = await api.post('/products', payload);
      return response.data.data;
    } catch (error) {
      console.error('❌ [productService] Error al crear producto:', error);
      throw error;
    }
  },

  // =============================================
  // ✏️ ACTUALIZAR PRODUCTO
  // =============================================
  async updateProduct(
    id: string,
    productData: Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt'>>
  ): Promise<Product> {
    try {
      const response = await api.put(`/products/${id}`, productData);
      return response.data.data;
    } catch (error) {
      console.error(`❌ [productService] Error al actualizar producto ${id}:`, error);
      throw error;
    }
  },

  // =============================================
  // 🗑️ ELIMINAR PRODUCTO
  // =============================================
  async deleteProduct(id: string): Promise<void> {
    try {
      await api.delete(`/products/${id}`);
    } catch (error) {
      console.error(`❌ [productService] Error al eliminar producto ${id}:`, error);
      throw error;
    }
  },
};