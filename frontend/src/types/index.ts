// 📁 frontend/src/types/index.ts

/**
 * 📌 TIPOS GLOBALES
 * 
 * Tipos compartidos en toda la aplicación.
 * Un solo lugar para evitar duplicaciones.
 * 
 * ✅ Fuente única de verdad:
 * - `User`      → auth, perfil, admin de usuarios
 * - `CropData`  → recorte de imágenes (cropper, uploader, formularios)
 * - `Product`   → catálogo, detalle, admin de productos
 * 
 * 🆕 Product y CropData unificados (antes duplicados en
 *    productService y adminService).
 */

// =============================================
// 👤 USER
// =============================================

/**
 * Usuario unificado.
 * 
 * Combina los campos de AuthContext y userService:
 * - id, fullName, email, phone, address, role (AuthContext)
 * - isActive, createdAt, updatedAt (userService)
 * 
 * `name` se mantiene como alias opcional de `fullName` por compatibilidad
 * (aunque no se usa en ningún lado, se deja por si acaso).
 */
export interface User {
  id: number;
  name?: string;           // Alias de fullName (compatibilidad)
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  role: "CLIENTE" | "ADMIN";
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// =============================================
// ✂️ CROP DATA
// =============================================

/**
 * Datos de recorte de una imagen (cropper).
 * 
 * Unificado: antes existía duplicado en productService y adminService.
 */
export interface CropData {
  x: number;
  y: number;
  width: number;
  height: number;
  zoom: number;
  aspect: number;
}

// =============================================
// 📦 PRODUCT
// =============================================

/**
 * Producto unificado.
 * 
 * Combina los campos de productService (catálogo) y adminService (admin):
 * - Campos comunes: id, name, description, price, sku, stock, images, crops,
 *   categoryId, category_name, isActive, isOnSale, discount, destacado,
 *   packPrice, packQuantity, createdAt.
 * - Campos opcionales: tags, variants, updatedAt (catálogo los usa, admin no).
 * 
 * `categoryId` acepta string | number:
 * - El backend devuelve number (o null).
 * - El catálogo lo trata como string en algunos lugares.
 * - El admin lo convierte con Number()/toString().
 * Aceptar ambos evita romper cualquiera de los dos usos.
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  sku: string;
  stock: number;
  images: string[];
  crops: CropData[];
  categoryId: string | number;
  category_name?: string;
  isActive: boolean;
  isOnSale: boolean;
  discount: number;
  tags?: string[];
  variants?: string[];
  destacado?: boolean;
  packPrice?: number | null;
  packQuantity?: number | null;
  createdAt: string;
  updatedAt?: string;
}