// 📁 frontend/src/hooks/useEditarPublicacion.ts

/**
 * 📌 HOOK PERSONALIZADO: useEditarPublicacion
 * 
 * Encapsula toda la lógica de la página de edición de publicaciones:
 * - Carga del producto a editar
 * - Carga de categorías
 * - Actualización del producto
 * - Estados de carga, error y datos
 * 
 * ✅ Buenas prácticas:
 * - Separa la lógica del diseño
 * - Reutilizable en otros componentes
 * - Fácil de testear
 * - Manejo de errores con toasts (helper centralizado)
 * - Sin `any` (usa `unknown` + `getErrorMessage`)
 * 
 * @param {string} id - ID del producto a editar
 * @returns {Object} - Estados y funciones para editar publicaciones
 */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  productService,
  type Product,
} from "../services/productService";
import { categoryService, type Category } from "../services/categoryService";
import {
  showErrorToastWithFallback,
  showSuccessToast,
  productErrors,
  successMessages,
  getErrorMessage,
} from "../utils/errorMessages";

// Tipo del payload de actualización (parcial, sin campos autogenerados)
type UpdateProductData = Partial<Omit<Product, "id" | "createdAt" | "updatedAt">>;

export function useEditarPublicacion(id: string) {
  const navigate = useNavigate();

  // =============================================
  // 🎯 ESTADOS
  // =============================================
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  // =============================================
  // 🔄 CARGAR PRODUCTO
  // =============================================
  const loadProduct = async () => {
    if (!id) {
      setError("ID de producto no proporcionado");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await productService.getProductById(id);
      setProduct(data);
    } catch (err: unknown) {
      // Mensaje legible para el estado de error
      const errorMessage = getErrorMessage(err);
      setError(errorMessage);

      // Toast con el helper centralizado
      showErrorToastWithFallback(err, productErrors.notFound);
    } finally {
      setLoading(false);
    }
  };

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
  // 💾 ACTUALIZAR PRODUCTO
  // =============================================
  const handleSubmit = async (productData: UpdateProductData) => {
    try {
      setSubmitting(true);
      await productService.updateProduct(id, productData);
      showSuccessToast(successMessages.productUpdated);
      navigate("/admin/productos");
    } catch (err: unknown) {
      showErrorToastWithFallback(err, productErrors.updateFailed);
    } finally {
      setSubmitting(false);
    }
  };

  // =============================================
  // 🚀 EFECTOS
  // =============================================
  useEffect(() => {
    if (id) {
      loadProduct();
      loadCategories();
    }
  }, [id]);

  // =============================================
  // 📦 EXPORTACIÓN
  // =============================================
  return {
    // 📦 Datos
    product,
    loading,
    loadingCategories,
    submitting,
    error,
    categories,

    // 📤 Funciones
    loadProduct,
    loadCategories,
    handleSubmit,
  };
}