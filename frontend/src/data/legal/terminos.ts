// 📁 frontend/src/data/legal/terminos.ts

/**
 * 📌 DATOS: TÉRMINOS Y CONDICIONES
 *
 * Texto legal de Comercial Uruguay, listo para renderizar con `LegalPage`.
 * Basado en la Ley 19.496 (Protección de los Derechos de los Consumidores).
 *
 * ✅ Cada sección tiene:
 * - `id`: ancla única para el índice (sin espacios, en minúsculas).
 * - `title`: título visible de la sección.
 * - `blocks`: contenido en bloques tipados (párrafo, lista, contacto).
 *
 * ⚠️ Pendiente:
 * - Razón social y RUT (placeholders `[RAZÓN SOCIAL]` y `[RUT]`).
 * - Dominio oficial (placeholder `[DOMINIO]`).
 * - Confirmar si aceptan tarjetas en el local (asumido: sí).
 * - Agregar analítica a la Política de Privacidad si se implementa.
 *
 * 📝 Nota: este texto no reemplaza la revisión de un abogado.
 *
 * ✅ Usa `empresaConfig` para datos de contacto (no hardcodear).
 */

import { empresaConfig } from "../../config/empresa";
import type { LegalDocument } from "./types";

// =============================================
// 📋 TÉRMINOS Y CONDICIONES
// =============================================

export const terminosData: LegalDocument = {
  title: "Términos y Condiciones",
  lastUpdated: "01 de diciembre de 2026",
  badge: "📄 Legal",
  sections: [
    // ---------------------------------------------
    // 1. Quiénes somos
    // ---------------------------------------------
    {
      id: "identificacion",
      title: "1. Quiénes somos",
      blocks: [
        {
          type: "paragraph",
          text: [
            "[RAZÓN SOCIAL], RUT [RUT], que opera comercialmente como ",
            { bold: empresaConfig.nombre },
            ' (en adelante, "Comercial Uruguay" o "nosotros"), con domicilio en ',
            empresaConfig.direccion,
            ', es titular del sitio web [DOMINIO] (en adelante, "el Sitio").',
          ],
        },
        {
          type: "paragraph",
          text: ["Puedes contactarnos por:"],
        },
        {
          type: "list",
          items: [
            ["WhatsApp: ", { phone: empresaConfig.whatsapp }],
            ["Correo: ", { email: empresaConfig.email }],
            ["Local: ", empresaConfig.direccion],
            [
              "Horario: ",
              `${empresaConfig.horario.lunesViernes} / ${empresaConfig.horario.sabado}`,
            ],
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 2. Aceptación y requisitos
    // ---------------------------------------------
    {
      id: "aceptacion",
      title: "2. Aceptación y requisitos",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Al registrarte, enviar un pedido o usar el Sitio, aceptas estos Términos y nuestra Política de Privacidad. Para usar el Sitio debes ser mayor de 18 años y tener capacidad legal para contratar. Si no estás de acuerdo con alguna parte, te pedimos no usar el Sitio.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 3. Cómo funciona el Sitio
    // ---------------------------------------------
    {
      id: "funcionamiento",
      title: "3. Cómo funciona el Sitio",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Comercial Uruguay es un catálogo vitrina: puedes explorar productos y armar un carrito, pero el Sitio no procesa compras ni pagos en línea.",
          ],
        },
        {
          type: "list",
          ordered: true,
          items: [
            ["Explora el catálogo y agrega productos a tu carrito."],
            [
              "Envía tu pedido: al finalizar, se genera un mensaje de WhatsApp con el detalle.",
            ],
            [
              "Confirmamos: verificamos la disponibilidad real y te informamos el valor total.",
            ],
            ["Concretamos la venta: coordinamos pago y entrega o retiro."],
          ],
        },
        {
          type: "paragraph",
          text: [
            "El pedido que envías por WhatsApp es una solicitud de compra, no una compra concretada. La venta se concreta cuando confirmamos disponibilidad y valor total, y tú aceptas y realizas el pago.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 4. Tu cuenta
    // ---------------------------------------------
    {
      id: "cuenta",
      title: "4. Tu cuenta",
      blocks: [
        {
          type: "paragraph",
          text: [
            'Para armar tu carrito y enviar pedidos debes registrarte. Al hacerlo te comprometes a:',
          ],
        },
        {
          type: "list",
          items: [
            [
              'Entregar datos verdaderos y mantenerlos actualizados desde "Mi Perfil".',
            ],
            [
              "Mantener la confidencialidad de tu contraseña y avisarnos si detectas un uso no autorizado.",
            ],
          ],
        },
        {
          type: "paragraph",
          text: [
            "Podemos suspender o cerrar cuentas que entreguen datos falsos, se usen con fines fraudulentos o infrinjan estos Términos.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 5. Productos, precios y disponibilidad
    // ---------------------------------------------
    {
      id: "productos",
      title: "5. Productos, precios y disponibilidad",
      blocks: [
        {
          type: "list",
          items: [
            [
              "Ofrecemos productos para el hogar, cumpleaños, juguetes, cabello, melamina, temporada y otras categorías.",
            ],
            [
              "Las imágenes son referenciales y pueden diferir levemente del producto real.",
            ],
            [
              "Todos los precios están en pesos chilenos (CLP) e incluyen IVA. Los precios del Sitio son los mismos que en el local.",
            ],
            [
              "La disponibilidad no se muestra en tiempo real. Siempre se confirma por WhatsApp.",
            ],
            [
              "Si detectamos un error evidente de precio antes de confirmar tu pedido, te lo informaremos y podrás elegir entre continuar con el precio correcto o cancelar sin costo.",
            ],
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 6. Confirmación y pago del pedido
    // ---------------------------------------------
    {
      id: "pago",
      title: "6. Confirmación y pago del pedido",
      blocks: [
        {
          type: "list",
          items: [
            [
              "Una vez confirmada la disponibilidad, preparamos tu pedido en el momento. Por eso te pedimos coordinar el pago o el retiro mientras te atendemos por WhatsApp.",
            ],
            [
              "Medios de pago: efectivo, transferencia bancaria y tarjetas de débito y crédito en el local. En envíos a otras ciudades, el pago se realiza por transferencia bancaria.",
            ],
            [
              "Documento tributario: emitimos boleta o factura electrónica, conforme a la normativa del SII.",
            ],
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 7. Retiro en tienda
    // ---------------------------------------------
    {
      id: "retiro",
      title: "7. Retiro en tienda",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Puedes retirar tu pedido en ",
            empresaConfig.direccion,
            ", dentro de nuestro horario de atención, indicando tu nombre y número de pedido. En los retiros, el pago puede realizarse en el local.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 8. Envíos
    // ---------------------------------------------
    {
      id: "envios",
      title: "8. Envíos",
      blocks: [
        {
          type: "list",
          items: [
            [
              "Realizamos envíos a todo Chile mediante empresas de transporte como Starken, Blue Express u otras.",
            ],
            [
              "Antes de que pagues, te informaremos por WhatsApp el costo total del envío y el plazo estimado de entrega.",
            ],
            [
              "El envío se paga por anticipado. Si el costo real resulta menor, te devolvemos la diferencia.",
            ],
            ["Para envíos fuera de la Quinta Región, recomendamos pedidos desde $50.000."],
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 9. Encargos con anticipación
    // ---------------------------------------------
    {
      id: "encargos",
      title: "9. Encargos con anticipación",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Puedes encargarnos productos con tiempo, por ejemplo para cumpleaños o temporadas especiales. Escríbenos por WhatsApp y te informaremos disponibilidad, valor y plazo antes de que confirmes.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 10. Garantía legal
    // ---------------------------------------------
    {
      id: "garantia",
      title: "10. Garantía legal",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Si un producto nuevo presenta una falla o defecto, le faltan piezas o partes, o no corresponde a lo que compraste, tienes derecho a la garantía legal durante 6 meses desde que lo recibes. Puedes elegir entre:",
          ],
        },
        {
          type: "list",
          items: [
            ["Cambio del producto."],
            ["Reparación gratuita."],
            ["Devolución del dinero."],
          ],
        },
        {
          type: "paragraph",
          text: [
            "Para ejercerla, escríbenos por WhatsApp o correo y presenta tu boleta u otro comprobante de compra.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 11. Derecho de retracto
    // ---------------------------------------------
    {
      id: "retracto",
      title: "11. Derecho de retracto",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Como los pedidos se realizan a distancia, tienes derecho a retractarte de la compra dentro de 10 días desde que recibes el producto (o lo retiras en el local). El producto debe estar sin uso, en buen estado y con su embalaje original. Coordinaremos contigo la devolución del producto y del reembolso.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 12. Cambios por gusto
    // ---------------------------------------------
    {
      id: "cambios-gusto",
      title: "12. Cambios por gusto",
      blocks: [
        {
          type: "paragraph",
          text: [
            "No ofrecemos cambios por gusto ni devoluciones por arrepentimiento en las compras realizadas directamente en el local. Esto no afecta la garantía legal ni el derecho de retracto descritos en las secciones 10 y 11.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 13. Uso adecuado del Sitio
    // ---------------------------------------------
    {
      id: "uso-adecuado",
      title: "13. Uso adecuado del Sitio",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Te comprometes a no usar el Sitio para fines ilícitos o fraudulentos, no intentar acceder a áreas restringidas, no interferir con su funcionamiento y no usar sus contenidos de forma indebida.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 14. Propiedad intelectual
    // ---------------------------------------------
    {
      id: "propiedad-intelectual",
      title: "14. Propiedad intelectual",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Los textos, imágenes, logotipos, diseños y demás contenidos del Sitio pertenecen a Comercial Uruguay o se usan con autorización, y están protegidos por las leyes de propiedad intelectual. No puedes copiarlos ni reproducirlos con fines comerciales sin nuestra autorización.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 15. Responsabilidad
    // ---------------------------------------------
    {
      id: "responsabilidad",
      title: "15. Responsabilidad",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Nada en estos Términos limita los derechos irrenunciables que la Ley N° 19.496, sobre Protección de los Derechos de los Consumidores, te otorga. Dentro de ese marco, Comercial Uruguay no responde por interrupciones o fallas del Sitio causadas por factores fuera de su control, ni por el uso indebido de los productos adquiridos.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 16. Privacidad
    // ---------------------------------------------
    {
      id: "privacidad",
      title: "16. Privacidad",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Tratamos tus datos personales conforme a nuestra Política de Privacidad, que forma parte de estos Términos.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 17. Modificaciones
    // ---------------------------------------------
    {
      id: "modificaciones",
      title: "17. Modificaciones",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Podemos actualizar estos Términos. Publicaremos la versión vigente en el Sitio con su fecha de actualización. Los cambios se aplican hacia adelante: tus pedidos ya confirmados se rigen por los Términos vigentes al momento de confirmarse.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 18. Ley aplicable y reclamos
    // ---------------------------------------------
    {
      id: "ley-aplicable",
      title: "18. Ley aplicable y reclamos",
      blocks: [
        {
          type: "paragraph",
          text: [
            "Estos Términos se rigen por las leyes de la República de Chile, en especial la Ley N° 19.496. Si tienes un problema con tu compra, escríbenos primero por WhatsApp o correo para resolverlo directamente. Además, puedes recurrir al SERNAC (sernac.cl) o presentar tu denuncia ante el juzgado de policía local que corresponda a tu domicilio o al nuestro.",
          ],
        },
      ],
    },

    // ---------------------------------------------
    // 19. Contacto
    // ---------------------------------------------
    {
      id: "contacto",
      title: "19. Contacto",
      blocks: [
        {
          type: "contact",
          lines: [
            "WhatsApp: ",
            { phone: empresaConfig.whatsapp },
            "Correo: ",
            { email: empresaConfig.email },
            "Local: ",
            empresaConfig.direccion,
          ],
        },
      ],
    },
  ],
};