// 📁 frontend/src/hooks/useCrearPublicacion.ts

/**
 * 📌 HOOK PERSONALIZADO: useCrearPublicacion
 * 
 * Encapsula toda la lógica de la página de creación de publicaciones:
 * - Carga de categorías
 * - Envío de producto (recibe datos de ProductForm)
 * - Estados de carga, error y datos
 * 
 * ✅ Buenas prácticas:
 * - Separa la lógica del diseño
 * - Reutilizable en otros componentes
 * - Fácil de testear
 * - Manejo de errores con toasts (helper centralizado)
 * - Sin `any` (usa `unknown` + `getErrorMessage`)
 * - Sin `console.log` de debug
 * 
 * @returns {Object} - Estados y funciones para crear publicaciones
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { productService, type CreateProductData } from "../services/productService";
import { categoryService, type Category } from "../services/categoryService";
import {
  showErrorToastWithFallback,
  showSuccessToast,
  productErrors,
  successMessages,
} from "../utils/errorMessages";

export function useCrearPublicacion() {
  const navigate = useNavigate();

  // =============================================
  // 🎯 ESTADOS
  // =============================================
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  // =============================================
  // 🔄 CARGAR CATEGORÍAS
  // =============================================
  const loadCategories = async () => {
    try {
      setLoadingCategories(true);
      const data = await categoryService.getCategories();
      setCategories(data);
    } catch (err: unknown) {
      showErrorToastWithFallback(err, productErrors.categoriesLoadFailed);
    } finally {
      setLoadingCategories(false);
    }
  };

  // =============================================
  // 🚀 ENVIAR FORMULARIO
  // =============================================
  const handleSubmit = async (productData: CreateProductData) => {
    try {
      setLoading(true);

      await productService.createProduct(productData);

      showSuccessToast(successMessages.productCreated);

      navigate("/admin/productos");
    } catch (err: unknown) {
      showErrorToastWithFallback(err, productErrors.createFailed);
    } finally {
      setLoading(false);
    }
  };

  // =============================================
  // 🚀 EFECTOS
  // =============================================
  useEffect(() => {
    loadCategories();
  }, []);

  // =============================================
  // 📦 EXPORTACIÓN
  // =============================================
  return {
    // 📦 Datos
    loading,
    categories,
    loadingCategories,

    // 📤 Funciones
    handleSubmit,
    loadCategories,
  };
}