// 📁 frontend/src/data/legal/types.ts

/**
 * 📌 TIPOS: MÓDULO LEGAL
 *
 * Fuente única de verdad para la forma del contenido legal
 * (Términos y Condiciones, Política de Privacidad, etc.).
 *
 * ✅ Por qué existe este archivo (SoC):
 * - Antes, `LegalSection` vivía dentro de `LegalPage.tsx` y los datos
 *   (`terminos.ts`, `privacidad.ts`) importaban el tipo DESDE el componente.
 *   Eso acoplaba datos → UI (dependencia invertida).
 * - Ahora los datos y el componente dependen de este módulo neutral.
 *
 * ✅ Por qué bloques tipados (y no strings con `whitespace-pre-line`):
 * - Permite listas reales (`<ul>` / `<ol>`), negritas inline y bloques
 *   de contacto con saltos de línea semánticos (`<br />`).
 * - Escalable: agregar un bloque nuevo (ej: `"link"`, `"table"`) no rompe
 *   los existentes. TypeScript obliga a manejarlo solo en `LegalPage`.
 *
 * ⚠️ Regla de oro:
 * - En este archivo NO se importa React ni JSX. Es data pura tipada.
 */

// =============================================
// 📋 TIPOS
// =============================================

/**
 * Fragmento de texto con formato inline (sin JSX).
 *
 * - `string`         → texto plano.
 * - `{ bold }`       → texto en negrita.
 * - `{ email }`      → correo electrónico (se renderiza como enlace `mailto:`).
 * - `{ phone }`      → teléfono (se renderiza como enlace `tel:`).
 *
 * Ejemplo:
 * ```ts
 * ["Escríbenos a ", { email: "hola@x.cl" }, " o por WhatsApp."]
 * ```
 */
export type LegalInline =
  | string
  | { bold: string }
  | { email: string }
  | { phone: string };

/**
 * Bloque de contenido dentro de una sección legal.
 *
 * - `paragraph` → párrafo (admite inline).
 * - `list`      → lista con viñetas (`<ul>`) o numerada (`<ol>`).
 * - `contact`   → bloque de contacto multilínea (líneas separadas por `<br />`).
 */
export type LegalBlock =
  | { type: "paragraph"; text: LegalInline[] }
  | { type: "list"; ordered?: boolean; items: LegalInline[][] }
  | { type: "contact"; lines: LegalInline[] };

/**
 * Sección de un documento legal.
 *
 * - `id`     → ancla única para el índice (kebab-case, sin espacios).
 * - `title`  → título visible de la sección.
 * - `blocks` → contenido de la sección (párrafos, listas, contacto).
 */
export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}

/**
 * Documento legal completo.
 *
 * Es lo que consume `LegalPage` para renderizar la página entera.
 *
 * - `title`       → título del documento (ej: "Términos y Condiciones").
 * - `lastUpdated` → fecha de última actualización (string fija, NO `new Date()`).
 * - `badge`       → etiqueta superior opcional (ej: "📄 Legal").
 * - `sections`    → secciones del documento.
 */
export interface LegalDocument {
  title: string;
  lastUpdated: string;
  badge?: string;
  sections: LegalSection[];
}