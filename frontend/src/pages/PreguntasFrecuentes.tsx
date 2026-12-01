// 📁 frontend/src/pages/PreguntasFrecuentes.tsx

/**
 * 📌 PÁGINA: PREGUNTAS FRECUENTES (FAQ)
 * 
 * Responde las dudas más comunes de los clientes.
 * Texto aprobado por el dueño. No modificar sin autorización.
 * 
 * ✅ Buenas prácticas:
 * - Diseño mobile-first
 * - Paleta de colores del proyecto
 * - Componentes de shadcn/ui
 * - Acordeón para preguntas (opcional, se puede hacer con <details>)
 */

import { useState } from "react";
import Layout from "../components/layout/Layout";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { FaWhatsapp, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { empresaConfig } from "../config/empresa";

// =============================================
// 📋 PREGUNTAS Y RESPUESTAS
// =============================================

const faqs = [
  {
    pregunta: "¿Cómo hago un pedido?",
    respuesta: "Regístrate en nuestro sitio, explora el catálogo y agrega al carrito los productos que te interesan. Luego envía tu pedido por WhatsApp. Nuestro equipo confirmará la disponibilidad y coordinará contigo el pago y el retiro o envío.",
  },
  {
    pregunta: "¿Necesito crear una cuenta para comprar?",
    respuesta: "Sí. El registro es rápido y te permite armar tu carrito, guardar tus favoritos y revisar tus pedidos.",
  },
  {
    pregunta: "¿Realizan envíos?",
    respuesta: "Sí, realizamos envíos a todo Chile. Trabajamos con los principales servicios de transporte, como Starken o Blue Express, y elegimos el más conveniente según tu ubicación. Para envíos fuera de la Quinta Región, recomendamos pedidos desde $50.000.",
  },
  {
    pregunta: "¿Cómo se paga el envío?",
    respuesta: "El envío se paga por anticipado. Cobramos el valor estimado con un pequeño excedente de resguardo, y si el costo real resulta menor, te devolvemos la diferencia. Todo se coordina de forma transparente por WhatsApp.",
  },
  {
    pregunta: "¿Puedo retirar mi pedido en tienda?",
    respuesta: "Sí. Puedes retirarlo y pagarlo directamente en nuestro local, en Uruguay 660, Valparaíso. Lunes a viernes: 9:00 a 18:30 hrs. Sábado: 10:00 a 15:00 hrs. Domingo: cerrado.",
  },
  {
    pregunta: "¿Qué medios de pago aceptan?",
    respuesta: "Aceptamos todos los medios de pago. En compras presenciales puedes pagar en el local, y en envíos a otras ciudades, el pago se realiza por transferencia bancaria. Emitimos boleta o factura según lo necesites.",
  },
  {
    pregunta: "¿Cómo se confirma la disponibilidad de un producto?",
    respuesta: "Al recibir tu pedido por WhatsApp, verificamos el stock de cada producto y te confirmamos antes de concretar la venta.",
  },
  {
    pregunta: "¿Cuándo debo pagar mi pedido?",
    respuesta: "Una vez confirmado, preparamos tu pedido en el momento, por lo que te pedimos realizar el pago de inmediato mientras te atendemos. Así podemos dejarlo listo sin demoras.",
  },
  {
    pregunta: "¿Los precios del catálogo son los mismos que en el local?",
    respuesta: "Sí. Los precios del catálogo son los mismos que encontrarás en tienda.",
  },
  {
    pregunta: "¿Venden al por mayor?",
    respuesta: "La mayoría de nuestros productos tienen precios por mayor, incluso al comprar al detalle. Si tienes un emprendimiento o necesitas mayores cantidades, escríbenos y te asesoramos.",
  },
  {
    pregunta: "¿Puedo encargar productos con anticipación?",
    respuesta: "Sí. Si necesitas algo específico o para una fecha determinada, como cumpleaños o temporada, puedes encargarlo con tiempo por WhatsApp y lo gestionamos para ti.",
  },
  {
    pregunta: "¿Existe un monto mínimo de compra?",
    respuesta: "Puedes pedir desde un solo producto. Para envíos fuera de la Quinta Región, lo ideal es superar los $50.000.",
  },
  {
    pregunta: "¿Aceptan cambios o devoluciones?",
    respuesta: "No realizamos cambios ni devoluciones. Te recomendamos revisar bien tu pedido antes de concretar la compra. Si tienes cualquier problema, escríbenos por WhatsApp y lo revisaremos contigo.",
  },
  {
    pregunta: "¿Cómo puedo contactarlos?",
    respuesta: "WhatsApp: +56 9 7530 3324. Correo: comercialuruguayvalpo@gmail.com. Local: Uruguay 660, Valparaíso.",
  },
];

// =============================================
// 🖥️ COMPONENTE PRINCIPAL
// =============================================

export default function PreguntasFrecuentes() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* ====== HERO ====== */}
        <Badge className="bg-[#00D2D3] text-white mb-4 px-4 py-1 rounded-full">
          ❓ Preguntas frecuentes
        </Badge>
        <h1 className="text-3xl font-extrabold text-[#603060] mb-2">
          Preguntas frecuentes
        </h1>
        <p className="text-gray-500 mb-8">
          Resolvemos las dudas más comunes para que compres con confianza.
        </p>

        {/* ====== LISTA DE PREGUNTAS ====== */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <Card
              key={index}
              className={`border-2 transition-all ${
                openIndex === index
                  ? "border-[#7D5FFF] shadow-lg"
                  : "border-gray-200 shadow-sm hover:border-[#7D5FFF]/50"
              }`}
            >
              <CardContent className="p-0">
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between p-4 text-left"
                  aria-expanded={openIndex === index}
                >
                  <span className="font-bold text-[#303030] pr-4">
                    {index + 1}. {faq.pregunta}
                  </span>
                  {openIndex === index ? (
                    <FaChevronUp className="text-[#7D5FFF] flex-shrink-0" />
                  ) : (
                    <FaChevronDown className="text-[#6A757C] flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-4 pb-4 text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                    {faq.respuesta}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ====== CTA WHATSAPP ====== */}
        <Card className="border-2 border-[#25D366] bg-gradient-to-r from-[#25D366]/10 to-[#128C7E]/10 shadow-lg mt-8">
          <CardContent className="p-6 text-center">
            <FaWhatsapp className="text-5xl text-[#25D366] mx-auto mb-3" />
            <h2 className="text-xl font-bold text-[#603060] mb-2">
              ¿No encontraste lo que buscabas?
            </h2>
            <p className="text-gray-600 mb-4">
              Escríbenos por WhatsApp y te respondemos a la brevedad.
            </p>
            <a
              href={`https://api.whatsapp.com/send?phone=${empresaConfig.whatsapp}&text=${encodeURIComponent("¡Hola! Tengo una consulta.")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#128C7E] hover:to-[#075E54] text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all hover:scale-105">
                <FaWhatsapp className="mr-2" /> Consultar por WhatsApp
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}