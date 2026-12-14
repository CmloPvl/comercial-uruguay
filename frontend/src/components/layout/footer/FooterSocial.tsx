// 📁 frontend/src/components/layout/footer/FooterSocial.tsx

/**
 * 📌 FOOTER SOCIAL
 * 
 * COMPONENTE DE DISEÑO (UI)
 * 
 * Muestra los iconos de redes sociales con sus colores reales.
 * Recibe la configuración desde empresaConfig.social.
 * 
 * ✅ Buenas prácticas:
 * - Componente presentacional (solo UI)
 * - Recibe datos por props (no depende de contexto)
 * - Reutilizable en otras partes de la app
 * - Colores reales de cada red social
 * - Usa empresaConfig.social (url + color + label)
 * - DRY: array de redes + .map() (fácil agregar una red nueva)
 * 
 * @param {Object} props
 * @param {Object} props.social - Objeto con las redes sociales
 * @param {Object} props.social.facebook - { url, color, label }
 * @param {Object} props.social.instagram - { url, color, label }
 * @param {Object} props.social.tiktok - { url, color, label }
 * @param {Object} props.social.whatsapp - { url, color, label }
 */

import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import type { IconType } from "react-icons";

// =============================================
// 📦 TIPOS
// =============================================

interface SocialNetwork {
  url: string;
  color: string;
  label: string;
}

interface FooterSocialProps {
  social: {
    facebook: SocialNetwork;
    instagram: SocialNetwork;
    tiktok: SocialNetwork;
    whatsapp: SocialNetwork;
  };
}

interface RedConfig {
  icon: IconType;
  data: SocialNetwork;
}

// =============================================
// 🖥️ COMPONENTE PRINCIPAL
// =============================================

export function FooterSocial({ social }: FooterSocialProps) {
  // Array de redes: agregar una nueva red = agregar una línea acá
  const redes: RedConfig[] = [
    { icon: FaFacebook, data: social.facebook },
    { icon: FaInstagram, data: social.instagram },
    { icon: FaTiktok, data: social.tiktok },
    { icon: FaWhatsapp, data: social.whatsapp },
  ];

  return (
    <div className="flex gap-3 mt-4">
      {redes.map(({ icon: Icon, data }) => (
        <a
          key={data.label}
          href={data.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ backgroundColor: data.color }}
          className="hover:opacity-80 text-white p-2 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg"
          aria-label={data.label}
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}