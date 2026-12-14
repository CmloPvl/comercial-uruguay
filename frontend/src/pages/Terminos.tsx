// 📁 frontend/src/pages/Terminos.tsx

/**
 * 📌 PÁGINA: TÉRMINOS Y CONDICIONES
 *
 * Renderiza el texto legal usando el componente reutilizable `LegalPage`.
 * Los datos vienen de `data/legal/terminos.ts` (bloques tipados, sin JSX).
 *
 * ✅ Buenas prácticas:
 * - Página delgada (solo conecta datos + componente).
 * - Sin lógica (la lógica está en `LegalPage`).
 * - Fácil de mantener: el texto se edita en `terminos.ts`.
 * - Usa spread (`{...terminosData}`) para pasar todas las props:
 *   si se agrega una prop nueva al `LegalDocument`, no hay que tocar esta página.
 */

import { LegalPage } from "../components/legal/LegalPage";
import { terminosData } from "../data/legal/terminos";

export default function Terminos() {
  return <LegalPage {...terminosData} />;
}