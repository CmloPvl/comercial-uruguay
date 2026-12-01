// 📁 frontend/src/schemas/profile.schema.ts

/**
 * 📌 ESQUEMAS DE PERFIL
 * 
 * Validación con Zod para el perfil del usuario:
 * - profileSchema: nombre, teléfono, dirección
 * - passwordChangeSchema: contraseña actual, nueva, confirmación
 * 
 * ✅ Buenas prácticas:
 * - Reutiliza campos de auth.schema.ts (sin duplicar reglas)
 * - Mensajes de error claros
 * - Tipado inferido para TypeScript
 */

import { z } from 'zod';
import {
  fullNameSchema,
  phoneSchema,
  addressSchema,
  passwordSchema,
  confirmPasswordSchema,
} from './auth.schema';

// =============================================
// 📋 PERFIL (nombre, teléfono, dirección)
// =============================================

export const profileSchema = z.object({
  fullName: fullNameSchema,
  phone: phoneSchema,
  address: addressSchema,
});

// =============================================
// 🔐 CAMBIO DE CONTRASEÑA
// =============================================

export const passwordChangeSchema = z
  .object({
    currentPassword: z.string().min(1, 'La contraseña actual es obligatoria'),
    newPassword: passwordSchema,
    confirmPassword: confirmPasswordSchema,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword'],
  });

// =============================================
// 📦 TIPOS
// =============================================

export type ProfileFormData = z.infer<typeof profileSchema>;
export type PasswordChangeFormData = z.infer<typeof passwordChangeSchema>;