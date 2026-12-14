// 📁 frontend/src/pages/Privacidad.tsx

/**
 * 📌 PÁGINA: POLÍTICA DE PRIVACIDAD
 *
 * Página de conexión (SoC):
 * - Los datos viven en `data/legal/privacidad.ts`.
 * - La UI vive en `components/legal/LegalPage.tsx`.
 * - Esta página solo une ambos.
 *
 * ✅ Beneficios vs versión anterior:
 * - Sin contenido hardcodeado (DRY).
 * - Sin `new Date()` en la fecha de actualización (bug fix):
 *   la fecha ahora es fija y refleja la publicación real.
 * - Layout, índice y paleta unificados con Términos.
 */

import { LegalPage } from "../components/legal/LegalPage";
import { privacidadData } from "../data/legal/privacidad";

export default function Privacidad() {
  return <LegalPage {...privacidadData} />;
}