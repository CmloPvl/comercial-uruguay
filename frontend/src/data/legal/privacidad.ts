// 📁 frontend/src/data/legal/privacidad.ts

/**
 * 📌 DATOS: POLÍTICA DE PRIVACIDAD
 *
 * Texto legal de Comercial Uruguay, listo para renderizar con `LegalPage`.
 * Basado en la Ley 19.496 y la Ley 21.719 (protección de datos personales).
 *
 * ✅ Cada sección tiene:
 * - `id`: ancla única para el índice (sin espacios, en minúsculas).
 * - `title`: título visible de la sección.
 * - `blocks`: contenido en bloques tipados (párrafo, lista, contacto).
 *
 * ⚠️ Pendiente:
 * - Razón social y RUT (placeholders `[RAZÓN SOCIAL]` y `[RUT]`).
 * - Agregar analítica (Google Analytics, Meta Pixel) si se implementa.
 * - Revisar cuando entre en vigencia la Ley 21.719 (15 de octubre de 2027).
 *
 * 📝 Nota: este texto no reemplaza la revisión de un abogado.
 *
 * ✅ Usa `empresaConfig` para datos de contacto (no hardcodear).
 */

import { empresaConfig } from "../../config/empresa";
import type { LegalDocument } from "./types";

// =============================================
// 📋 POLÍTICA DE PRIVACIDAD
// =============================================

export const privacidadData: LegalDocument = {
  title: "Política de Privacidad",
  lastUpdated: "01 de diciembre de 2026",
  badge: "🔒 Privacidad",
  sections: [
    // ---------------------------------------------
    // 1. Responsable
    // ---------------------------------------------
    {
      id: "responsable",
      title: "1. Responsable",
      blocks: [
        {
          type: "paragraph",
          text: [
            "[RAZÓN SOCIAL], RUT [RUT], que opera como ",
            { bold: empresaConfig.nombre },
            ", con domicilio en ",
            empresaConfig.direccion,
            ", es responsable del tratamiento de tus datos personales.",
          ],
        },
        {
          type: "contact",
          lines: ["Contacto: ", { email: empresaConfig.email }],
        },
      ],
    },

    // ---------------------------------------------
    // 2. Datos que recopilamos
    // ---------------------------------------------
    {
      id: "datos",
      title: "2. Datos que recopilamos",
      blocks: [
        {
          type: "list",
          items: [
            [
              { bold: "Datos de tu cuenta:" },
              " nombre completo, correo electrónico y contraseña. Tu contraseña se guarda cifrada y nunca en un formato legible.",
            ],
            [
              { bold: "Datos opcionales:" },
              " teléfono y dirección.",
            ],
            [
              { bold: "Actividad en el Sitio:" },
              " carrito, favoritos y pedidos.",
            ],
            [
              { bold: "Comunicaciones:" },
              " los mensajes que nos envías por WhatsApp o correo.",
            ],
            [
              { bold: "Datos técnicos:" },
              " información básica necesaria para la seguridad y el funcionamiento del Sitio.",
            ],
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 3. Para qué usamos tus datos
    // ---------------------------------------------
    {
      id: "finalidades",
      title: "3. Para qué usamos tus datos",
      blocks: [
        {
          type: "list",
          items: [
            ["Crear y administrar tu cuenta."],
            [
              "Gestionar tus pedidos: confirmar disponibilidad, coordinar pago, retiro o envío.",
            ],
            [
              "Emitir boletas o facturas y cumplir obligaciones legales y tributarias.",
            ],
            [
              "Enviarte correos relacionados con tu cuenta, como la recuperación de contraseña.",
            ],
            ["Atender tus consultas y reclamos."],
            ["Mantener la seguridad del Sitio y prevenir fraudes."],
          ],
        },
        {
          type: "paragraph",
          text: [
            "No vendemos tus datos. Solo te enviaremos comunicaciones comerciales si tú lo aceptas.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 4. Con quién los compartimos
    // ---------------------------------------------
    {
      id: "compartir",
      title: "4. Con quién los compartimos",
      blocks: [
        {
          type: "list",
          items: [
            [
              "Proveedores tecnológicos que nos prestan servicios de alojamiento, base de datos y envío de correos, y que tratan los datos por nuestra cuenta. Algunos pueden almacenar información en servidores fuera de Chile.",
            ],
            [
              "Empresas de transporte, solo con los datos necesarios para entregar tu pedido (nombre, teléfono y dirección).",
            ],
            [
              "WhatsApp: cuando nos escribes, tu mensaje se rige además por las políticas de esa plataforma.",
            ],
            ["Autoridades, cuando la ley lo exija."],
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 5. Por cuánto tiempo los conservamos
    // ---------------------------------------------
    {
      id: "conservacion",
      title: "5. Por cuánto tiempo los conservamos",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Mientras tu cuenta esté activa y por el tiempo necesario para las finalidades descritas. Los documentos tributarios se conservan durante el plazo que exige la ley. Después, eliminamos o anonimizamos los datos.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 6. Seguridad
    // ---------------------------------------------
    {
      id: "seguridad",
      title: "6. Seguridad",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Aplicamos medidas razonables para proteger tus datos, como el cifrado de contraseñas, conexiones seguras y control de acceso. Ningún sistema es infalible, por eso te recomendamos usar una contraseña única y no compartirla.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 7. Tus derechos
    // ---------------------------------------------
    {
      id: "derechos",
      title: "7. Tus derechos",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Puedes solicitar el acceso, la rectificación, la eliminación o la oposición al tratamiento de tus datos escribiendo a ",
            { email: empresaConfig.email },
            '. También puedes actualizar tus datos desde "Mi Perfil".',
          ],
        },
        {
          type: "paragraph",
          text: [
            "Responderemos tu solicitud lo antes posible. La eliminación puede estar sujeta a obligaciones legales de conservación, como las tributarias.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 8. Menores de edad
    // ---------------------------------------------
    {
      id: "menores",
      title: "8. Menores de edad",
      blocks: [
        {
          type: "paragraph",
          text: [
            "El Sitio está dirigido a personas mayores de 18 años. No recopilamos datos de menores de forma intencional.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 9. Almacenamiento en tu navegador
    // ---------------------------------------------
    {
      id: "navegador",
      title: "9. Almacenamiento en tu navegador",
      blocks: [
        {
          type: "paragraph",
          text: [
            "El Sitio usa el almacenamiento local de tu navegador únicamente para mantener tu sesión iniciada. No usamos herramientas de publicidad ni de seguimiento con fines comerciales.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 10. Cambios a esta política
    // ---------------------------------------------
    {
      id: "cambios",
      title: "10. Cambios a esta política",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Podemos actualizar esta política. Publicaremos la versión vigente en el Sitio, con su fecha de actualización.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 11. Contacto
    // ---------------------------------------------
    {
      id: "contacto",
      title: "11. Contacto",
      blocks: [
        {
          type: "paragraph",
          text: ["Para consultas sobre privacidad:"],
        },
        {
          type: "contact",
          lines: [
            "Correo: ",
            { email: empresaConfig.email },
            "WhatsApp: ",
            { phone: empresaConfig.whatsapp },
            "Local: ",
            empresaConfig.direccion,
          ],
        },
      ],
    },
  ],
};