# 🗺️ ROADMAP — Comercial Uruguay

> **Plan de trabajo por fases.**
> Marca con `[x]` las tareas completadas. Cuando termines una fase, bórrala.
> **Última actualización:** 2026-12-14
> **Versión del proyecto:** v1.2.0-beta.12

---

## 📑 Índice

1. [Cómo usar este archivo](#cómo-usar-este-archivo)
2. [Fase 1: Alta prioridad](#fase-1-alta-prioridad)
3. [Fase 2: Media prioridad](#fase-2-media-prioridad)
4. [Fase 3: Performance e imágenes](#fase-3-performance-e-imágenes)
5. [Fase 4: Mejoras (cuando haya tiempo)](#fase-4-mejoras-cuando-haya-tiempo)
6. [Fase 5: Deuda técnica](#fase-5-deuda-técnica)
7. [Cómo trabajar con agentes IA](#cómo-trabajar-con-agentes-ia)
8. [Documentos relacionados](#documentos-relacionados)

---

## 🧭 Cómo usar este archivo

- **Al inicio de cada sesión**: abre este archivo y elige la siguiente tarea pendiente (`[ ]`).
- **Al terminar una tarea**: cámbiala a `[x]` o bórrala.
- **Cuando termines una fase**: borra toda la fase (ya no es necesaria).
- **Al final de cada sesión**: actualiza `ESTADO.md` y `CHANGELOG.md`.

> ⚠️ **Nota:** las prioridades son orientativas (no fechas). "Alta" = conviene hacerlo pronto; "Media" = siguiente; "Performance" = optimización; "Mejoras" = cuando haya tiempo; "Deuda técnica" = limpieza/refactor pendiente.

---

## 🔴 Fase 1: Alta prioridad

| #   | Tarea                              | ¿Hecho? | Tiempo estimado |
| --- | ---------------------------------- | ------- | --------------- |
| 1   | **Resend de recuperar contraseña** | [ ]     | 1-2 horas       |
| 2   | **Backup de Supabase**             | [ ]     | 30 min          |

### Detalle de cada tarea

#### 1. Resend de recuperar contraseña

- **Archivos:** `backend/src/services/email.services.ts`, `backend/src/controllers/auth.controller.ts`, `frontend/src/hooks/useRecoverPassword.ts`, `frontend/src/pages/auth/RecuperarContrasena.tsx`, `frontend/src/pages/auth/ResetPassword.tsx`.
- **Qué hacer:**
  - Verificar que el dominio esté verificado en Resend.
  - Probar el flujo completo con un email real.
  - Fallback: si Resend falla, mostrar mensaje claro ("contacta por WhatsApp").
- **Por qué:** si falla, un cliente queda bloqueado sin poder recuperar su cuenta.

#### 2. Backup de Supabase

- **Qué hacer:**
  - Activar backups diarios en Supabase (plan gratuito ya los tiene).
  - Exportar un dump semanal a un lugar seguro (Google Drive, S3).
- **Por qué:** protege los datos del negocio.

---

## 🟠 Fase 2: Media prioridad

| #   | Tarea                                               | ¿Hecho? | Tiempo estimado |
| --- | --------------------------------------------------- | ------- | --------------- |
| 3   | **Mejorar Perfil** (eliminar cuenta + editar email) | [ ]     | 1-2 horas       |
| 4   | **Reconectar detalle de pedido** (`/pedido/:id`)    | [ ]     | 2-3 horas       |
| 5   | **Búsqueda en descripción + tags**                  | [ ]     | 1-2 horas       |
| 6   | **Botón flotante de WhatsApp** (mobile)             | [ ]     | 30 min          |

### Detalle de cada tarea

#### 3. Mejorar Perfil (eliminar cuenta + editar email)

- **Archivos:** `frontend/src/pages/Perfil.tsx`, `frontend/src/hooks/usePerfil.ts`, `backend/src/controllers/user.controller.ts`.
- **Qué hacer:**
  - **Eliminar cuenta** (con confirmación).
  - **Editar email** (con validación y verificación si aplica).
- **Nota:** nombre, teléfono, contraseña y pedidos **ya están** (beta.10).
- **Por qué:** los clientes necesitan gestionar su cuenta por completo.

#### 4. Reconectar detalle de pedido (`/pedido/:id`)

- **Archivos:** `frontend/src/pages/MisPedidos.tsx`, `frontend/src/components/profile/OrderCard.tsx`, `frontend/src/App.tsx`, `frontend/src/services/orderService.ts`, `backend/src/controllers/order.controller.ts`.
- **Qué hacer:**
  - Recrear/recuperar `DetallePedido.tsx` **con SoC** (hook `useDetallePedido.ts`, sin `any`, con helper de toasts).
  - Agregar ruta `/pedido/:id` en `App.tsx` con `ProtectedRoute`.
  - Volver a agregar los `<Link to="/pedido/:id">` en `MisPedidos` y `OrderCard`.
  - **Verificar seguridad en backend:** que `getOrderById` solo devuelva el pedido si pertenece al usuario autenticado (o si es admin).
- **Por qué:** los links "Ver Detalle" estaban rotos (ruta inexistente) y se eliminaron en beta.11. La funcionalidad es útil para el cliente.
- **Nota:** `orderService.getOrderById` se mantuvo en el service para cuando se reconecte.

#### 5. Búsqueda en descripción + tags

- **Archivos:** `backend/src/models/Product.ts` (ampliar `findAllWithFilters`), `frontend/src/hooks/useProducts.ts` (ya tiene debounce).
- **Qué hacer:**
  - Backend: `WHERE name ILIKE $1 OR description ILIKE $1 OR tags::text ILIKE $1`.
  - Frontend: sin cambios (ya envía `search`).
- **Por qué:** escalar el buscador para cuando el catálogo crezca.

#### 6. Botón flotante de WhatsApp (mobile)

- **Archivos:** `frontend/src/components/layout/Layout.tsx` (agregar botón flotante).
- **Qué hacer:**
  - Botón fijo en la esquina inferior derecha (verde WhatsApp).
  - Solo visible en mobile (`md:hidden`).
  - Abre `https://api.whatsapp.com/send?phone=56975303324` con mensaje predefinido (usar `api.whatsapp.com`, no `wa.me`).
- **Por qué:** mejora la experiencia en mobile.

---

## ⚡ Fase 3: Performance e imágenes

| #   | Tarea                                               | ¿Hecho? | Tiempo estimado |
| --- | --------------------------------------------------- | ------- | --------------- |
| 7   | **`loading="lazy"` en imágenes**                    | [ ]     | 30 min          |
| 8   | **Code-splitting con `React.lazy()`**               | [ ]     | 1-2 horas       |
| 9   | **Optimización de subida de imágenes** (cámara)     | [ ]     | 2-3 horas       |
| 10  | **`srcset` + `sizes` (imágenes responsive)**        | [ ]     | 1-2 horas       |
| 11  | **Formato WebP** (opcional, si Supabase lo soporta) | [ ]     | 1 hora          |

### Detalle de cada tarea

#### 7. `loading="lazy"` en imágenes

- **Archivos:** `ProductCard.tsx`, `ProductoDetalle.tsx`, `ImageCarousel.tsx`, `Ofertas.tsx`.
- **Qué hacer:**
  - Agregar `loading="lazy"` a todas las `<img>` below-the-fold (cards, galería, carrusel).
  - La **primera imagen del hero** debe ser `loading="eager"` + `fetchpriority="high"` (above the fold).
- **Por qué:** mobile carga más rápido; ahorra datos; mejora Core Web Vitals (SEO).
- **Impacto:** alto (especialmente en mobile).

#### 8. Code-splitting con `React.lazy()`

- **Archivos:** `App.tsx` (rutas), `pages/admin/*`, `pages/ProductoDetalle.tsx`, `pages/Carrito.tsx`, `pages/Perfil.tsx`, `pages/MisPedidos.tsx`.
- **Qué hacer:**
  - Envolver páginas admin y páginas de usuario con `React.lazy()` + `<Suspense fallback={<LoadingSpinner />}>`.
  - **Prioridad:** todo `/admin/*` (el cliente nunca lo usa) + `ProductoDetalle` + páginas logueadas.
- **Por qué:** el bundle inicial baja de ~1.4 MB a ~500 KB. La primera carga es más rápida.
- **Impacto:** alto (mobile + Core Web Vitals).

#### 9. Optimización de subida de imágenes (cámara nueva)

- **Archivos:** `components/admin/ImageUploader.tsx`, `components/admin/ImageCropper.tsx`, `hooks/useSupabaseUpload.ts`, `services/productService.ts`.
- **Qué hacer:**
  - **Comprimir** antes de subir (usar `browser-image-compression`, ya en `package.json` — verificar si se usa).
  - **Generar 3 versiones** al subir: `300px` (thumbnail), `600px` (card), `1200px` (detalle). Subir las 3 a Supabase Storage.
  - **Nombres consistentes:** `producto-{id}-300.jpg`, `producto-{id}-600.jpg`, `producto-{id}-1200.jpg`.
  - **Formato:** WebP si Supabase lo soporta (más liviano que JPEG).
  - **Documentar** el flujo para Camilo (guía de fotografía: fondo, luz, ángulo, resolución).
- **Por qué:** imágenes profesionales + carga rápida + ahorro de datos. Clave para la cámara nueva.
- **Nota:** requiere tocar `ImageUploader` + Supabase Storage. Es un proyecto en sí mismo.
- **Impacto:** alto (calidad visual + performance).

#### 10. `srcset` + `sizes` (imágenes responsive)

- **Archivos:** `ProductCard.tsx`, `ProductoDetalle.tsx`, `ImageCarousel.tsx`.
- **Qué hacer:**
  - Usar `srcSet` + `sizes` para que el navegador elija la versión correcta según el tamaño de pantalla.
  - Ejemplo: `srcSet="producto-300.jpg 300w, producto-600.jpg 600w, producto-1200.jpg 1200w"` + `sizes="(max-width: 640px) 300px, (max-width: 1024px) 600px, 1200px"`.
- **Por qué:** mobile descarga la imagen de 300px en vez de 1200px → 4x menos datos.
- **Depende de:** tarea 9 (tener las 3 versiones subidas).
- **Impacto:** alto (mobile).

#### 11. Formato WebP (opcional)

- **Archivos:** `ImageUploader.tsx`, `ProductCard.tsx`.
- **Qué hacer:**
  - Convertir a WebP al subir (más liviano que JPEG, ~30% menos peso).
  - Usar `<picture>` con fallback a JPEG si el navegador no soporta WebP (raro en 2026, pero por si acaso).
- **Por qué:** menos peso = carga más rápida.
- **Nota:** verificar si Supabase Storage soporta WebP nativamente o si hay que convertir en el frontend.
- **Impacto:** medio (opcional, depende de Supabase).

---

## 🟢 Fase 4: Mejoras (cuando haya tiempo)

| #   | Tarea                                            | ¿Hecho? | Tiempo estimado |
| --- | ------------------------------------------------ | ------- | --------------- |
| 12  | **Tests** (hooks críticos + `calculateSubtotal`) | [ ]     | 3-4 horas       |
| 13  | **SEO básico** (sitemap, metadatos por producto) | [ ]     | 2 horas         |
| 14  | **Analítica** (Vercel Analytics o Plausible)     | [ ]     | 1 hora          |
| 15  | **PWA** (opcional)                               | [ ]     | 3-4 horas       |

### Detalle de cada tarea

#### 12. Tests

- **Qué hacer:**
  - Tests unitarios de `calculateSubtotal` (backend).
  - Tests de `useCarrito` y `useProducts` (frontend).
  - Test end-to-end del flujo crítico (catálogo → carrito → WhatsApp) con Playwright.
- **Por qué:** para no romper nada al refactorizar.
- **Nota:** hay tests en backend (`auth.test.ts`, `product.test.ts`) → **validar** si cubren lo que pide esta tarea antes de marcarla.

#### 13. SEO básico

- **Qué hacer:**
  - Sitemap (`sitemap.xml`).
  - Metadatos por producto (title, description, Open Graph).
  - `robots.txt`.
  - Schema.org (`Product` + `Offer`) para rich snippets.
- **Por qué:** para aparecer en Google.

#### 14. Analítica

- **Qué hacer:**
  - Vercel Analytics (free) o Plausible (free tier).
  - Saber qué buscan, qué ven, qué abandonan.
- **Por qué:** sin caja registradora, la analítica web es la única fuente de datos.

#### 15. PWA (opcional)

- **Qué hacer:**
  - Manifest + service worker.
  - Catálogo instalable en el celular.
- **Por qué:** mejora la experiencia mobile (opcional).

---

## 🧹 Fase 5: Deuda técnica

| #   | Tarea                                                        | ¿Hecho? | Tiempo estimado |
| --- | ------------------------------------------------------------ | ------- | --------------- |
| 16  | **`getErrorMessage` / `handle400Error` usan `any`**          | [ ]     | 30 min          |
| 17  | **`CartItem` tipo importado desde `CartContext`**            | [ ]     | 30 min          |
| 18  | **`ProductForm` `onSubmit: (data: any)`**                    | [ ]     | 30 min          |
| 19  | **`useSupabaseUpload.ts` comentario de ruta desactualizado** | [ ]     | 5 min           |
| 20  | **`MEJORAS.txt` ideas no migradas al ROADMAP** (si aplica)   | [ ]     | —               |

### Detalle de cada tarea

#### 16. `getErrorMessage` / `handle400Error` usan `any`

- **Archivo:** `frontend/src/utils/errorMessages.ts`.
- **Qué hacer:** cambiar `(error: any)` → `(error: unknown)` + estrechar.
- **Por qué:** convención del proyecto (sin `any`).

#### 17. `CartItem` tipo importado desde `CartContext`

- **Archivo:** `frontend/src/components/cart/CartItem.tsx` (importa tipo desde `context/CartContext`).
- **Qué hacer:** mover el tipo `CartItem` a `types/index.ts` (junto a `Product` y `CropData`) y actualizar imports.
- **Por qué:** desacoplar componente → contexto; tipos compartidos en `types/`.

#### 18. `ProductForm` `onSubmit: (data: any)`

- **Archivo:** `frontend/src/components/admin/products/ProductForm.tsx`.
- **Qué hacer:** tipar `onSubmit` con `CreateProductData` (o `UpdateProductData`).
- **Por qué:** convención del proyecto (sin `any`).

#### 19. `useSupabaseUpload.ts` comentario de ruta desactualizado

- **Archivo:** `frontend/src/hooks/useSupabaseUpload.ts` (línea 1).
- **Qué hacer:** cambiar `// 📁 frontend/src/hooks/use-supabase-upload.ts` → `// 📁 frontend/src/hooks/useSupabaseUpload.ts`.
- **Por qué:** cosmético, consistencia.

#### 20. `MEJORAS.txt` ideas no migradas al ROADMAP

- **Qué hacer:** revisar si alguna idea de `MEJORAS.txt` (eliminado) no está en el ROADMAP y agregarla.
- **Por qué:** no perder ideas útiles.

---

## 🧠 Cómo trabajar con agentes IA

### Al inicio de cada chat nuevo

1. Pega `PROMPT.md` (contexto del proyecto).
2. Pega `ESTADO.md` (estado actual).
3. Pega `ROADMAP.md` (opcional — solo si vas a tomar una tarea del plan).
4. Pega el `cat` del archivo específico que vas a editar.
5. Indica: **"Quiero hacer X"** (la tarea del roadmap).

### Durante la sesión

- Pide **una cosa a la vez**.
- Pregunta **"¿por qué?"** cada vez que el agente proponga un cambio.
- Predice qué va a pasar antes de pegar.
- Usa `grep` en vez de `cat` para cambios pequeños.

### Al final de cada sesión

1. Actualiza `ESTADO.md` (módulos + últimos cambios).
2. Actualiza `CHANGELOG.md` (nueva versión).
3. Marca la tarea como `[x]` en `ROADMAP.md` (o bórrala).
4. Commit + push.

---

## 📚 Documentos relacionados

- [`PROMPT.md`](./PROMPT.md) — Contexto, reglas, stack, convenciones.
- [`ESTADO.md`](./ESTADO.md) — Estado actual del proyecto (módulos, últimos cambios).
- [`CHANGELOG.md`](./CHANGELOG.md) — Historial completo de cambios por versión.
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — Flujo de trabajo, commits, cómo contribuir.
- [`README.md`](./README.md) — Descripción general, instalación, funcionalidades.
