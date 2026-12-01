// 📁 frontend/src/components/profile/ProfileDataTab.tsx

/**
 * 📌 PROFILE DATA TAB
 * 
 * Pestaña de datos personales del perfil.
 * 
 * ✅ Buenas prácticas:
 * - Componente presentacional (solo UI)
 * - Usa ProfileField (input reutilizable)
 * - Recibe datos y funciones por props
 */

import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { ProfileField } from "./ProfileField";
import { getInitials, getAvatarColor, formatDate } from "../../utils/perfilUtils";
import type { User } from "../../types";

interface ProfileDataTabProps {
  user: User;
  formData: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
  };
  setFormData: (data: { fullName: string; email: string; phone: string; address: string }) => void;
  savingProfile: boolean;
  isDirty: boolean;
  fieldErrors: Record<string, string>;
  onSave: () => void;
}

export function ProfileDataTab({
  user,
  formData,
  setFormData,
  savingProfile,
  isDirty,
  fieldErrors,
  onSave,
}: ProfileDataTabProps) {
  return (
    <Card className="border-2 border-[#7D5FFF] shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#603060]">📋 Datos Personales</h2>
            <p className="text-[#6A757C] text-sm">Actualiza tu información de contacto</p>
          </div>
          <Badge className="bg-[#7D5FFF] text-white px-3 py-1">
            {user.role || "CLIENTE"}
          </Badge>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <Avatar className="w-16 h-16 ring-2 ring-[#7D5FFF]/30">
            <AvatarFallback
              className={`${getAvatarColor(user.fullName || "User")} text-white text-2xl font-bold`}
            >
              {getInitials(user.fullName || "Usuario")}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold text-[#303030]">{user.fullName}</p>
            <p className="text-sm text-[#6A757C]">{user.email}</p>
            {user.createdAt && (
              <p className="text-xs text-[#7D5FFF] font-medium">
                Miembro desde {formatDate(user.createdAt)}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <ProfileField
            icon="👤"
            label="Nombre completo"
            value={formData.fullName}
            onChange={(value) => setFormData({ ...formData, fullName: value })}
            placeholder="Tu nombre completo"
            error={fieldErrors.fullName}
          />

          <ProfileField
            icon="📧"
            label="Correo electrónico"
            type="email"
            value={formData.email}
            onChange={() => {}}
            disabled
            helpText="ℹ️ El correo no se puede modificar"
          />

          <ProfileField
            icon="📱"
            label="Teléfono"
            type="tel"
            value={formData.phone}
            onChange={(value) => setFormData({ ...formData, phone: value })}
            placeholder="+56 9 1234 5678"
            error={fieldErrors.phone}
          />

          <ProfileField
            icon="📍"
            label="Dirección"
            value={formData.address}
            onChange={(value) => setFormData({ ...formData, address: value })}
            placeholder="Tu dirección"
            error={fieldErrors.address}
          />

          <div className="flex gap-3 pt-4">
            <Button
              onClick={onSave}
              disabled={savingProfile || !isDirty}
              className="bg-[#7D5FFF] hover:bg-[#603060] text-white font-bold px-6 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {savingProfile ? "Guardando..." : "💾 Guardar cambios"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}