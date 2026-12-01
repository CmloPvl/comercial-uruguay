// 📁 frontend/src/pages/Contacto.tsx

/**
 * 📌 PÁGINA: CONTACTO
 * 
 * Formulario de contacto que envía el mensaje por WhatsApp.
 * Sin backend: el mensaje se genera y se abre WhatsApp.
 * 
 * ✅ Mejoras:
 * - Formulario conectado a WhatsApp (sin backend).
 * - Validación básica (nombre, email, mensaje).
 * - Toasts de éxito/error (helper centralizado).
 * - Link de WhatsApp directo.
 * - Información de contacto (dirección, teléfono, email, horario).
 */

import { useState } from "react";
import Layout from "../components/layout/Layout";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { empresaConfig } from "../config/empresa";
import { showSuccessToast, showErrorToastWithFallback } from "../utils/errorMessages";

export default function Contacto() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    mensaje: "",
  });
  const [enviando, setEnviando] = useState(false);

  // =============================================
  // 📤 ENVIAR MENSAJE POR WHATSAPP
  // =============================================
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validación básica
    if (!formData.nombre.trim() || !formData.email.trim() || !formData.mensaje.trim()) {
      showErrorToastWithFallback(
        new Error("Todos los campos son obligatorios"),
        "Todos los campos son obligatorios"
      );
      return;
    }

    setEnviando(true);

    try {
      // Generar mensaje de WhatsApp
      const message = `¡Hola ${empresaConfig.nombre}! 👋

📩 *Nuevo mensaje de contacto:*

👤 *Nombre:* ${formData.nombre}
📧 *Email:* ${formData.email}
💬 *Mensaje:* ${formData.mensaje}

¿Podrían responder a la brevedad? ¡Gracias! 🙌`;

      // Abrir WhatsApp
      window.open(
        `https://api.whatsapp.com/send?phone=${empresaConfig.whatsapp}&text=${encodeURIComponent(message)}`,
        "_blank"
      );

      showSuccessToast("Mensaje enviado. Te responderemos pronto.");
      
      // Limpiar formulario
      setFormData({ nombre: "", email: "", mensaje: "" });
    } catch (err) {
      showErrorToastWithFallback(err, "Error al enviar el mensaje");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Badge className="bg-[#FFD93D] text-[#303030] mb-4 px-4 py-1 rounded-full">
          📞 Contacto
        </Badge>
        <h1 className="text-3xl font-extrabold text-[#603060] mb-2">
          Contáctanos
        </h1>
        <p className="text-gray-500 mb-8">
          ¿Tienes preguntas, sugerencias o necesitas ayuda? Estamos aquí para ti.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ====== FORMULARIO ====== */}
          <Card className="border-2 border-[#7D5FFF]/30 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] mb-4">📝 Envíanos un mensaje</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label className="text-sm font-bold text-[#303030]">Nombre completo</Label>
                  <Input
                    type="text"
                    placeholder="Tu nombre completo"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="mt-1 border-2 border-[#7D5FFF] focus:ring-2 focus:ring-[#FFD93D]"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-bold text-[#303030]">Correo electrónico</Label>
                  <Input
                    type="email"
                    placeholder="tucorreo@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1 border-2 border-[#7D5FFF] focus:ring-2 focus:ring-[#FFD93D]"
                    required
                  />
                </div>
                <div>
                  <Label className="text-sm font-bold text-[#303030]">Mensaje</Label>
                  <Textarea
                    placeholder="Escribe tu mensaje aquí..."
                    rows={4}
                    value={formData.mensaje}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                    className="mt-1 border-2 border-[#7D5FFF] focus:ring-2 focus:ring-[#FFD93D]"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={enviando}
                  className="w-full bg-gradient-to-r from-[#7D5FFF] to-[#603060] hover:from-[#603060] hover:to-[#7D5FFF] text-white font-bold py-3 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {enviando ? "Enviando..." : "📩 Enviar mensaje"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* ====== INFORMACIÓN DE CONTACTO ====== */}
          <div className="space-y-4">
            <Card className="border-2 border-[#00D2D3]/30 shadow-lg">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-[#603060] mb-4">📍 Información</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-600">
                    <FaMapMarkerAlt className="text-[#FF6B81] text-lg" />
                    <span>{empresaConfig.direccion}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <FaPhone className="text-[#FFD93D] text-lg" />
                    <a href={`tel:${empresaConfig.telefono}`} className="hover:text-[#603060] transition">
                      {empresaConfig.telefono}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <FaEnvelope className="text-[#7D5FFF] text-lg" />
                    <a href={`mailto:${empresaConfig.email}`} className="hover:text-[#603060] transition">
                      {empresaConfig.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <FaWhatsapp className="text-[#25D366] text-lg" />
                    <a 
                      href={`https://wa.me/${empresaConfig.whatsapp}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-[#25D366] transition"
                    >
                      {empresaConfig.telefono}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-[#FFD93D]/50 shadow-lg">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-[#603060] mb-4">🕐 Horario de atención</h2>
                <div className="space-y-1 text-gray-600">
                  <p><strong>Lunes a Viernes:</strong> {empresaConfig.horario.lunesViernes}</p>
                  <p><strong>Sábado:</strong> {empresaConfig.horario.sabado}</p>
                  <p><strong>Domingo:</strong> {empresaConfig.horario.domingo}</p>
                </div>
              </CardContent>
            </Card>

            {/* WhatsApp directo */}
            <a 
              href={`https://api.whatsapp.com/send?phone=${empresaConfig.whatsapp}&text=${encodeURIComponent("¡Hola! Quiero contactarme con Comercial Uruguay.")}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full bg-[#25D366] hover:bg-[#25D366]/80 text-white font-bold py-4 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] text-center"
            >
              <FaWhatsapp className="inline mr-2 text-xl" />
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}