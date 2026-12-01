// 📁 frontend/src/components/profile/ProfileField.tsx

/**
 * 📌 PROFILE FIELD - Input reutilizable
 * 
 * Componente de diseño (UI) para un campo de formulario:
 * - Label con ícono
 * - Input
 * - Mensaje de error (si existe)
 * 
 * ✅ Buenas prácticas:
 * - Componente presentacional (solo UI)
 * - Reutilizable en todos los formularios del perfil
 * - Accesible (label + input)
 */

import { Input } from "../ui/input";
import { Label } from "../ui/label";

interface ProfileFieldProps {
  /** Ícono (emoji o componente) */
  icon: React.ReactNode;
  /** Texto del label */
  label: string;
  /** Tipo de input (text, email, tel, password) */
  type?: string;
  /** Valor del input */
  value: string;
  /** Función al cambiar el valor */
  onChange: (value: string) => void;
  /** Placeholder */
  placeholder?: string;
  /** Mensaje de error (si existe) */
  error?: string;
  /** Si el input está deshabilitado */
  disabled?: boolean;
  /** Atributo autoComplete */
  autoComplete?: string;
  /** Si es obligatorio */
  required?: boolean;
  /** Texto de ayuda debajo del input */
  helpText?: string;
}

export function ProfileField({
  icon,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  autoComplete,
  required = false,
  helpText,
}: ProfileFieldProps) {
  return (
    <div>
      <Label className="text-sm font-bold text-[#303030] flex items-center gap-2">
        <span>{icon}</span> {label}
      </Label>
      <Input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1 border-2 ${
          error
            ? "border-[#FF6B81]"
            : disabled
            ? "border-gray-300 bg-gray-50 cursor-not-allowed"
            : "border-[#7D5FFF] focus:ring-2 focus:ring-[#FFD93D]"
        }`}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        required={required}
      />
      {helpText && <p className="text-xs text-[#6A757C] mt-1">{helpText}</p>}
      {error && <p className="text-xs text-[#FF6B81] mt-1">{error}</p>}
    </div>
  );
}