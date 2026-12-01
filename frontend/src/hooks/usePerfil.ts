// 📁 frontend/src/hooks/usePerfil.ts

/**
 * 📌 HOOK PERSONALIZADO: usePerfil
 * 
 * Encapsula toda la lógica de la página de Perfil:
 * - Carga de datos del usuario
 * - Actualización de perfil (con validación Zod)
 * - Cambio de contraseña (con validación Zod)
 * - Carga de pedidos (ordenados)
 * 
 * ✅ Buenas prácticas:
 * - Separa la lógica del diseño
 * - Reutilizable en otros componentes
 * - Fácil de testear
 * - Toasts con el helper centralizado
 * - Validación con Zod + fieldErrors por campo
 * 
 * 🆕 Sesión 1A:
 * - Toasts con showErrorToastWithFallback / showSuccessToast
 * - Estados separados: savingProfile, savingPassword, loadingOrders, ordersError
 * - Sin any (unknown + getErrorMessage)
 * - Sin window.location.reload() ni localStorage directo (usa updateUser)
 * - useCallback en loadProfile y loadOrders
 * - useEffect con [user?.id]
 * 
 * 🆕 Sesión 1B:
 * - Validación con Zod (profileSchema, passwordChangeSchema)
 * - fieldErrors por campo
 * - Teléfono normalizado
 * - trim() en los datos
 * - isDirty para deshabilitar "Guardar"
 * - Pedidos ordenados con useMemo
 */

import { useState, useEffect, useCallback, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { userService } from "../services/userService";
import { orderService, type Order } from "../services/orderService";
import { profileSchema, passwordChangeSchema } from "../schemas/profile.schema";
import {
  showSuccessToast,
  showErrorToastWithFallback,
  getErrorMessage,
  profileErrors,
  successMessages,
} from "../utils/errorMessages";

// =============================================
// 🔧 HELPER: NORMALIZAR TELÉFONO
// =============================================
/**
 * Quita espacios, guiones y paréntesis del teléfono.
 * Ej: "+56 9 1234 5678" → "+56912345678"
 */
function normalizePhone(phone: string): string {
  return phone.replace(/[\s\-()]/g, "");
}

// =============================================
// 🎯 HOOK PRINCIPAL
// =============================================

export function usePerfil() {
  // =============================================
  // 🔐 CONTEXTOS
  // =============================================
  const { user, logout, updateUser } = useAuth();

  // =============================================
  // 🎯 ESTADOS
  // =============================================
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);

  // 🆕 fieldErrors por campo
  const [profileFieldErrors, setProfileFieldErrors] = useState<Record<string, string>>({});
  const [passwordFieldErrors, setPasswordFieldErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // =============================================
  // 🆕 IS DIRTY (hay cambios sin guardar)
  // =============================================
  const isDirty = useMemo(() => {
    if (!user) return false;
    return (
      formData.fullName.trim() !== (user.fullName || "").trim() ||
      normalizePhone(formData.phone) !== normalizePhone(user.phone || "") ||
      formData.address.trim() !== (user.address || "").trim()
    );
  }, [formData, user]);

  // =============================================
  // 🆕 PEDIDOS ORDENADOS (más reciente primero)
  // =============================================
  const sortedOrders = useMemo(() => {
    return [...orders].sort((a, b) => {
      const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return dateB - dateA;
    });
  }, [orders]);

  // =============================================
  // 🔄 CARGAR PERFIL
  // =============================================
  const loadProfile = useCallback(async () => {
    try {
      setLoadingProfile(true);
      const profile = await userService.getProfile();
      setFormData({
        fullName: profile.fullName || user?.fullName || "",
        email: profile.email || user?.email || "",
        phone: profile.phone || user?.phone || "",
        address: profile.address || user?.address || "",
      });
    } catch (err: unknown) {
      showErrorToastWithFallback(err, profileErrors.loadFailed);
    } finally {
      setLoadingProfile(false);
    }
  }, [user?.fullName, user?.email, user?.phone, user?.address]);

  // =============================================
  // 📦 CARGAR PEDIDOS
  // =============================================
  const loadOrders = useCallback(async () => {
    try {
      setLoadingOrders(true);
      setOrdersError(null);
      const data = await orderService.getOrders();
      setOrders(data || []);
    } catch (err: unknown) {
      const message = getErrorMessage(err);
      setOrdersError(message);
      showErrorToastWithFallback(err, profileErrors.ordersLoadFailed);
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  // =============================================
  // 💾 GUARDAR PERFIL (con validación Zod)
  // =============================================
  const handleSave = async () => {
    setProfileFieldErrors({});

    // 🆕 Normalizar datos antes de validar
    const dataToValidate = {
      fullName: formData.fullName.trim(),
      phone: normalizePhone(formData.phone) || undefined,
      address: formData.address.trim() || undefined,
    };

    // 🆕 Validar con Zod
    const result = profileSchema.safeParse(dataToValidate);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      setProfileFieldErrors(errors);
      // Mostrar el primer error en un toast
      const firstError = Object.values(errors)[0];
      showErrorToastWithFallback(new Error(firstError), firstError);
      return;
    }

    setSavingProfile(true);

    try {
      const updatedUser = await userService.updateProfile(result.data);

      // 🆕 Actualizar el contexto (navbar sin recargar)
      updateUser({
        fullName: updatedUser.fullName,
        phone: updatedUser.phone,
        address: updatedUser.address,
      });

      setFormData({
        fullName: updatedUser.fullName,
        email: updatedUser.email,
        phone: updatedUser.phone || "",
        address: updatedUser.address || "",
      });

      showSuccessToast(successMessages.profileUpdated);
    } catch (err: unknown) {
      showErrorToastWithFallback(err, profileErrors.updateFailed);
    } finally {
      setSavingProfile(false);
    }
  };

  // =============================================
  // 🔐 CAMBIAR CONTRASEÑA (con validación Zod)
  // =============================================
  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordFieldErrors({});

    // 🆕 Validar con Zod
    const result = passwordChangeSchema.safeParse(passwordData);
    if (!result.success) {
      const errors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) {
          errors[err.path[0] as string] = err.message;
        }
      });
      setPasswordFieldErrors(errors);
      const firstError = Object.values(errors)[0];
      showErrorToastWithFallback(new Error(firstError), firstError);
      return;
    }

    setSavingPassword(true);
    try {
      await userService.updatePassword({
        currentPassword: result.data.currentPassword,
        newPassword: result.data.newPassword,
      });

      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      showSuccessToast(successMessages.passwordUpdated);
    } catch (err: unknown) {
      showErrorToastWithFallback(err, profileErrors.passwordUpdateFailed);
    } finally {
      setSavingPassword(false);
    }
  };

  // =============================================
  // 🚀 EFECTOS
  // =============================================
  useEffect(() => {
    if (user?.id) {
      loadProfile();
      loadOrders();
    }
  }, [user?.id, loadProfile, loadOrders]);

  // =============================================
  // 📦 EXPORTACIÓN
  // =============================================
  return {
    // 📦 Datos
    user,
    logout,
    savingProfile,
    savingPassword,
    loadingProfile,
    loadingOrders,
    ordersError,
    orders: sortedOrders,  // 🆕 ordenados
    formData,
    setFormData,
    passwordData,
    setPasswordData,
    isDirty,  // 🆕
    profileFieldErrors,  // 🆕
    passwordFieldErrors,  // 🆕

    // 📤 Funciones
    handleSave,
    handlePasswordChange,
    loadProfile,
    loadOrders,
  };
}