// 📁 frontend/src/pages/Nosotros.tsx

/**
 * 📌 PÁGINA: NOSOTROS
 * 
 * Página "Sobre nosotros" con historia, misión, visión, valores,
 * por qué elegirnos, más solicitados, cómo comprar, equipo, futuro y CTA.
 * 
 * Texto aprobado por el dueño. No modificar sin autorización.
 */

import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  FaStore,
  FaTruck,
  FaUsers,
  FaStar,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaCheckCircle,
  FaHeart,
} from "react-icons/fa";
import { empresaConfig } from "../config/empresa";

export default function Nosotros() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* ====== HERO ====== */}
        <Badge className="bg-[#7D5FFF] text-white mb-4 px-4 py-1 rounded-full">
          👥 Nosotros
        </Badge>
        <h1 className="text-3xl font-extrabold text-[#603060] mb-2">
          Sobre Comercial Uruguay
        </h1>
        <p className="text-gray-500 mb-8">
          Más de 15 años abasteciendo a las familias de Valparaíso con productos útiles a precios justos.
        </p>

        <div className="space-y-6">
          {/* ====== NUESTRA HISTORIA ====== */}
          <Card className="border-2 border-[#7D5FFF]/30 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaStore className="text-[#7D5FFF]" />
                Nuestra historia
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Comercial Uruguay nació hace más de 15 años como un pequeño local de "todo a $100" y "todo a $1000" en el centro de Valparaíso. Desde el primer día nos guió un principio que se mantiene hasta hoy: reinvertir para ofrecer siempre más variedad y mejores productos.
              </p>
              <p className="text-gray-600 leading-relaxed mt-2">
                Ese compromiso nos permitió crecer de forma sostenida hasta convertirnos en un referente de la zona, con más de 1000 productos en las categorías de hogar, cumpleaños, juguetes, cabello, melamina y artículos de temporada. Cuando llegó la pandemia, continuamos operando y abasteciendo a la comunidad con artículos de aseo de primera necesidad.
              </p>
              <p className="text-gray-600 leading-relaxed mt-2">
                Hoy atendemos a vecinos, familias, colegios, comercios del sector y personas que transitan hacia el hospital Van Buren. Frente a la competencia de grandes centros comerciales, nos diferenciamos por dos razones: precios convenientes y una atención cercana y confiable.
              </p>
              <p className="text-gray-600 leading-relaxed mt-2">
                Muchos de nuestros clientes nos conocen como "el todo a $100", un nombre que recordamos con aprecio porque refleja nuestros orígenes.
              </p>
            </CardContent>
          </Card>

          {/* ====== MISIÓN Y VISIÓN ====== */}
          <Card className="border-2 border-[#00D2D3]/30 shadow-lg">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                    <FaStar className="text-[#FFD93D]" />
                    Misión
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Ofrecer productos útiles y de calidad a precios accesibles, con una atención cercana y responsable que genere confianza en cada cliente.
                  </p>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                    <FaTruck className="text-[#00D2D3]" />
                    Visión
                  </h2>
                  <p className="text-gray-600 leading-relaxed">
                    Ser la tienda de referencia para las familias de la Quinta Región y Santiago, y contribuir al desarrollo de nuevos emprendedores.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* ====== VALORES ====== */}
          <Card className="border-2 border-[#FFD93D]/50 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaUsers className="text-[#FF6B81]" />
                Nuestros valores
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#F0F0C0]/30 p-4 rounded-xl border border-[#FFD93D]/30">
                  <h3 className="font-bold text-[#603060]">🤝 Honestidad</h3>
                  <p className="text-sm text-gray-600">Precios claros, información veraz y trato transparente.</p>
                </div>
                <div className="bg-[#F0C0F0]/30 p-4 rounded-xl border border-[#7D5FFF]/30">
                  <h3 className="font-bold text-[#603060]">💚 Cercanía</h3>
                  <p className="text-sm text-gray-600">Escuchamos a cada cliente y lo asesoramos según lo que necesita.</p>
                </div>
                <div className="bg-[#D4F0D4]/30 p-4 rounded-xl border border-[#90C090]/30">
                  <h3 className="font-bold text-[#603060]">⭐ Calidad</h3>
                  <p className="text-sm text-gray-600">Seleccionamos productos funcionales y bien presentados, con una buena relación precio-valor.</p>
                </div>
                <div className="bg-[#FFE0D4]/30 p-4 rounded-xl border border-[#FF9F43]/30">
                  <h3 className="font-bold text-[#603060]">🚀 Compromiso</h3>
                  <p className="text-sm text-gray-600">Cumplimos lo que prometemos y apoyamos a nuestra comunidad.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* ====== ¿POR QUÉ ELEGIRNOS? ====== */}
          <Card className="border-2 border-[#00D2D3]/30 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaCheckCircle className="text-[#00D2D3]" />
                ¿Por qué elegirnos?
              </h2>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#90C090] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-[#603060]">Precios accesibles</h3>
                    <p className="text-sm text-gray-600">Ahorro real sin renunciar a la calidad.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#90C090] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-[#603060]">Amplio catálogo</h3>
                    <p className="text-sm text-gray-600">Más de 1000 productos reunidos en un solo lugar.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#90C090] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-[#603060]">Atención personalizada</h3>
                    <p className="text-sm text-gray-600">Orientación clara y trato amable en cada compra.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#90C090] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-[#603060]">Pedidos simples por WhatsApp</h3>
                    <p className="text-sm text-gray-600">Armas tu pedido en línea, confirmamos disponibilidad y lo dejamos listo para retiro o envío.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaCheckCircle className="text-[#90C090] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-[#603060]">Compromiso con la comunidad</h3>
                    <p className="text-sm text-gray-600">Crecemos junto a quienes nos rodean.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* ====== LOS MÁS SOLICITADOS ====== */}
          <Card className="border-2 border-[#FF6B81]/30 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaHeart className="text-[#FF6B81]" />
                Los más solicitados
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Algunos productos destacan por la preferencia constante de nuestros clientes: las masitas para jugar, el perfilador y las sorpresas.
              </p>
            </CardContent>
          </Card>

          {/* ====== CÓMO COMPRAR ====== */}
          <Card className="border-2 border-[#7D5FFF]/30 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaStore className="text-[#7D5FFF]" />
                Cómo comprar
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-gray-600">
                <li>Explora el catálogo desde cualquier dispositivo.</li>
                <li>Agrega los productos que te interesan al carrito.</li>
                <li>Envía tu pedido por WhatsApp.</li>
                <li>Confirmamos disponibilidad y coordinamos retiro o envío.</li>
              </ol>
            </CardContent>
          </Card>

          {/* ====== NUESTRO EQUIPO ====== */}
          <Card className="border-2 border-[#FFD93D]/50 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaUsers className="text-[#FF6B81]" />
                Nuestro equipo
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Somos un negocio familiar respaldado por un equipo comprometido con la atención, la reposición y la selección de mercadería. Trabajamos cada día para que encuentres lo que buscas, bien surtido y al mejor precio.
              </p>
            </CardContent>
          </Card>

          {/* ====== EL FUTURO ====== */}
          <Card className="border-2 border-[#00D2D3]/30 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaTruck className="text-[#00D2D3]" />
                El futuro
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Mantenemos la misma filosofía del primer día: reinvertir para crecer. Nuestros próximos pasos incluyen abrir nuevas sucursales en la Quinta Región y Santiago, ampliar el catálogo con nuevos productos y apoyar a emprendedores que quieran desarrollar su propio negocio.
              </p>
            </CardContent>
          </Card>

          {/* ====== UBICACIÓN ====== */}
          <Card className="border-2 border-[#FF6B81]/30 shadow-lg">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-[#603060] flex items-center gap-2 mb-3">
                <FaMapMarkerAlt className="text-[#FF6B81]" />
                Visítanos
              </h2>
              <p className="text-gray-600 leading-relaxed">
                <strong>Dirección:</strong> {empresaConfig.direccion}
              </p>
              <p className="text-gray-600 leading-relaxed mt-2">
                <strong>Horario:</strong> Lun-Vie {empresaConfig.horario.lunesViernes} | Sáb {empresaConfig.horario.sabado}
              </p>
              <p className="text-gray-600 leading-relaxed mt-2">
                <strong>Teléfono:</strong> {empresaConfig.telefono}
              </p>
            </CardContent>
          </Card>

          {/* ====== CTA WHATSAPP ====== */}
          <Card className="border-2 border-[#25D366] bg-gradient-to-r from-[#25D366]/10 to-[#128C7E]/10 shadow-lg">
            <CardContent className="p-6 text-center">
              <FaWhatsapp className="text-5xl text-[#25D366] mx-auto mb-3" />
              <h2 className="text-xl font-bold text-[#603060] mb-2">
                ¿Listo para conocer nuestros productos?
              </h2>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
                <Link to="/productos">
                  <Button className="bg-gradient-to-r from-[#7D5FFF] to-[#603060] hover:from-[#603060] hover:to-[#7D5FFF] text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all hover:scale-105 w-full sm:w-auto">
                    🛒 Ver catálogo
                  </Button>
                </Link>
                <Link
                  to={`https://wa.me/${empresaConfig.whatsapp}?text=${encodeURIComponent("¡Hola! Quiero hacer una consulta.")}`}
                  target="_blank"
                >
                  <Button className="bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#128C7E] hover:to-[#075E54] text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all hover:scale-105 w-full sm:w-auto">
                    <FaWhatsapp className="mr-2" /> Consultar por WhatsApp
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}