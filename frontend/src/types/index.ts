// 📁 frontend/src/types/index.ts

/**
 * 📌 TIPOS GLOBALES
 * 
 * Tipos compartidos en toda la aplicación.
 * Un solo lugar para evitar duplicaciones.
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