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
4. [Fase 3: Mejoras](#fase-3-mejoras)
5. [Fase 4: Deuda técnica](#fase-4-deuda-técnica)
6. [Cómo trabajar con agentes IA](#cómo-trabajar-con-agentes-ia)
7. [Documentos relacionados](#documentos-relacionados)

---

## 🧭 Cómo usar este archivo

- **Al inicio de cada sesión**: abre este archivo y elige la siguiente tarea pendiente (`[ ]`).
- **Al terminar una tarea**: cámbiala a `[x]` o bórrala.
- **Cuando termines una fase**: borra toda la fase (ya no es necesaria).
- **Al final de cada sesión**: actualiza `ESTADO.md` y `CHANGELOG.md`.

> ⚠️ **Nota:** las prioridades son orientativas (no fechas). "Alta" = conviene hacerlo pronto; "Media" = siguiente; "Mejoras" = cuando haya tiempo; "Deuda técnica" = limpieza/refactor pendiente.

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

## 🟢 Fase 3: Mejoras (cuando haya tiempo)

| #   | Tarea                                            | ¿Hecho? | Tiempo estimado |
| --- | ------------------------------------------------ | ------- | --------------- |
| 7   | **Tests** (hooks críticos + `calculateSubtotal`) | [ ]     | 3-4 horas       |
| 8   | **SEO básico** (sitemap, metadatos por producto) | [ ]     | 2 horas         |
| 9   | **Analítica** (Vercel Analytics o Plausible)     | [ ]     | 1 hora          |
| 10  | **PWA** (opcional)                               | [ ]     | 3-4 horas       |

### Detalle de cada tarea

#### 7. Tests

- **Qué hacer:**
  - Tests unitarios de `calculateSubtotal` (backend).
  - Tests de `useCarrito` y `useProducts` (frontend).
  - Test end-to-end del flujo crítico (catálogo → carrito → WhatsApp) con Playwright.
- **Por qué:** para no romper nada al refactorizar.
- **Nota:** hay tests en backend (`auth.test.ts`, `product.test.ts`) → **validar** si cubren lo que pide esta tarea antes de marcarla.

#### 8. SEO básico

- **Qué hacer:**
  - Sitemap (`sitemap.xml`).
  - Metadatos por producto (title, description, Open Graph).
  - `robots.txt`.
- **Por qué:** para aparecer en Google.

#### 9. Analítica

- **Qué hacer:**
  - Vercel Analytics (free) o Plausible (free tier).
  - Saber qué buscan, qué ven, qué abandonan.
- **Por qué:** sin caja registradora, la analítica web es la única fuente de datos.

#### 10. PWA (opcional)

- **Qué hacer:**
  - Manifest + service worker.
  - Catálogo instalable en el celular.
- **Por qué:** mejora la experiencia mobile (opcional).

---

## 🧹 Fase 4: Deuda técnica

| #   | Tarea                                                        | ¿Hecho? | Tiempo estimado |
| --- | ------------------------------------------------------------ | ------- | --------------- |
| 11  | **`getErrorMessage` / `handle400Error` usan `any`**          | [ ]     | 30 min          |
| 12  | **`CartItem` tipo importado desde `CartContext`**            | [ ]     | 30 min          |
| 13  | **`ProductForm` `onSubmit: (data: any)`**                    | [ ]     | 30 min          |
| 14  | **`useSupabaseUpload.ts` comentario de ruta desactualizado** | [ ]     | 5 min           |
| 15  | **`MEJORAS.txt` ideas no migradas al ROADMAP** (si aplica)   | [ ]     | —               |

### Detalle de cada tarea

#### 11. `getErrorMessage` / `handle400Error` usan `any`

- **Archivo:** `frontend/src/utils/errorMessages.ts`.
- **Qué hacer:** cambiar `(error: any)` → `(error: unknown)` + estrechar.
- **Por qué:** convención del proyecto (sin `any`).

#### 12. `CartItem` tipo importado desde `CartContext`

- **Archivo:** `frontend/src/components/cart/CartItem.tsx` (importa tipo desde `context/CartContext`).
- **Qué hacer:** mover el tipo `CartItem` a `types/index.ts` (junto a `Product` y `CropData`) y actualizar imports.
- **Por qué:** desacoplar componente → contexto; tipos compartidos en `types/`.

#### 13. `ProductForm` `onSubmit: (data: any)`

- **Archivo:** `frontend/src/components/admin/products/ProductForm.tsx`.
- **Qué hacer:** tipar `onSubmit` con `CreateProductData` (o `UpdateProductData`).
- **Por qué:** convención del proyecto (sin `any`).

#### 14. `useSupabaseUpload.ts` comentario de ruta desactualizado

- **Archivo:** `frontend/src/hooks/useSupabaseUpload.ts` (línea 1).
- **Qué hacer:** cambiar `// 📁 frontend/src/hooks/use-supabase-upload.ts` → `// 📁 frontend/src/hooks/useSupabaseUpload.ts`.
- **Por qué:** cosmético, consistencia.

#### 15. `MEJORAS.txt` ideas no migradas al ROADMAP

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
