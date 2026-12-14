// 📁 frontend/src/components/legal/LegalPage.tsx

/**
 * 📌 LEGAL PAGE - Componente reutilizable
 *
 * Renderiza cualquier documento legal (Términos, Privacidad, etc.)
 * a partir de un `LegalDocument` (data pura tipada).
 *
 * ✅ Buenas prácticas (SoC):
 * - Componente presentacional (solo UI).
 * - Recibe los datos por props (no hardcodea texto).
 * - Tipos importados desde `data/legal/types.ts` (dependencia neutral).
 * - Reutilizable para /terminos y /privacidad.
 * - Índice con anclas (navegación rápida).
 * - Mobile-first.
 *
 * ✅ Renderizado por bloques:
 * - `paragraph` → párrafo con inline (texto, negrita, email, teléfono).
 * - `list`      → <ul> o <ol> con items inline.
 * - `contact`   → líneas de contacto separadas por <br /> semántico.
 *
 * 🔧 Nota sobre `<Layout>`:
 * - Por ahora se mantiene dentro del componente (como estaba antes).
 * - Se evaluará moverlo a `App.tsx` en un paso posterior para evitar
 *   doble layout si las rutas ya están envueltas.
 */

import { Link } from "react-router-dom";
import Layout from "../layout/Layout";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import type {
  LegalBlock,
  LegalDocument,
  LegalInline,
} from "../../data/legal/types";

// =============================================
// 📋 PROPS
// =============================================

interface LegalPageProps extends LegalDocument {}

// =============================================
// 🧩 SUBCOMPONENTES INTERNOS (renderizado por bloque)
// =============================================

/**
 * Renderiza un fragmento inline (`string` | bold | email | phone).
 * - `bold`  → <strong>
 * - `email` → <a href="mailto:...">
 * - `phone` → <a href="tel:...">
 */
function InlineText({ value }: { value: LegalInline }) {
  if (typeof value === "string") return <>{value}</>;
  if ("bold" in value) return <strong>{value.bold}</strong>;
  if ("email" in value)
    return (
      <a
        href={`mailto:${value.email}`}
        className="text-[#7D5FFF] hover:text-[#603060] hover:underline"
      >
        {value.email}
      </a>
    );
  // phone
  return (
    <a
      href={`tel:${value.phone.replace(/\s+/g, "")}`}
      className="text-[#7D5FFF] hover:text-[#603060] hover:underline"
    >
      {value.phone}
    </a>
  );
}

/** Renderiza un bloque según su `type` (unión discriminada). */
function LegalBlockRenderer({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="leading-relaxed">
          {block.text.map((v, i) => (
            <InlineText key={i} value={v} />
          ))}
        </p>
      );

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={
            block.ordered
              ? "list-decimal pl-6 space-y-1"
              : "list-disc pl-6 space-y-1"
          }
        >
          {block.items.map((item, i) => (
            <li key={i}>
              {item.map((v, j) => (
                <InlineText key={j} value={v} />
              ))}
            </li>
          ))}
        </Tag>
      );
    }

    case "contact":
      return (
        <p className="leading-relaxed">
          {block.lines.map((v, i) => (
            <span key={i}>
              <InlineText value={v} />
              {i < block.lines.length - 1 && <br />}
            </span>
          ))}
        </p>
      );

    default:
      // Exhaustividad: si se agrega un bloque nuevo y no se maneja,
      // TypeScript lo marca acá en compilación.
      return null;
  }
}

// =============================================
// 🖥️ COMPONENTE PRINCIPAL
// =============================================

export function LegalPage({
  title,
  lastUpdated,
  sections,
  badge = "📄 Legal",
}: LegalPageProps) {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-12 px-4">
        <Card className="border-2 border-[#00D2D3] shadow-2xl">
          <CardContent className="p-8">
            {/* Header */}
            <Badge className="bg-[#00D2D3] text-white mb-4 px-4 py-1 rounded-full">
              {badge}
            </Badge>
            <h1 className="text-3xl font-extrabold text-[#603060] mb-2">
              {title}
            </h1>
            <p className="text-gray-500 mb-6 text-sm">
              Última actualización: {lastUpdated}
            </p>

            {/* Índice */}
            <nav className="bg-[#FAF9E2] border-2 border-[#FFD93D]/50 rounded-xl p-4 mb-8">
              <p className="font-bold text-[#603060] mb-2">📑 Índice</p>
              <ul className="space-y-1 text-sm">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-[#7D5FFF] hover:text-[#603060] hover:underline transition"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Secciones */}
            <div className="space-y-8 text-gray-700">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-20"
                >
                  <h2 className="text-xl font-bold text-[#603060] mb-3">
                    {section.title}
                  </h2>
                  <div className="space-y-3">
                    {section.blocks.map((block, i) => (
                      <LegalBlockRenderer key={i} block={block} />
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {/* Footer */}
            <div className="mt-12 pt-6 border-t border-gray-200 text-center">
              <Link
                to="/"
                className="text-[#7D5FFF] hover:text-[#603060] hover:underline font-medium"
              >
                ← Volver al inicio
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}