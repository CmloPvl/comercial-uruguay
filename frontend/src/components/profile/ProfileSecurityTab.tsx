// 📁 frontend/src/components/profile/ProfileSecurityTab.tsx

/**
 * 📌 PROFILE SECURITY TAB
 * 
 * Pestaña de seguridad (cambio de contraseña).
 * 
 * ✅ Buenas prácticas:
 * - Componente presentacional (solo UI)
 * - Usa ProfileField (input reutilizable)
 * - Formulario con onSubmit
 */

import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { ProfileField } from "./ProfileField";

interface ProfileSecurityTabProps {
  passwordData: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  };
  setPasswordData: (data: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) => void;
  savingPassword: boolean;
  fieldErrors: Record<string, string>;
  onSubmit: (e: React.FormEvent) => void;
}

export function ProfileSecurityTab({
  passwordData,
  setPasswordData,
  savingPassword,
  fieldErrors,
  onSubmit,
}: ProfileSecurityTabProps) {
  return (
    <Card className="border-2 border-[#FF6B81] shadow-lg">
      <CardContent className="p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-[#603060]">🔐 Seguridad</h2>
          <p className="text-[#6A757C] text-sm">Cambia tu contraseña para mantener tu cuenta segura</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <ProfileField
            icon="🔒"
            label="Contraseña actual"
            type="password"
            value={passwordData.currentPassword}
            onChange={(value) => setPasswordData({ ...passwordData, currentPassword: value })}
            placeholder="••••••••"
            autoComplete="current-password"
            required
            error={fieldErrors.currentPassword}
          />

          <ProfileField
            icon="🔒"
            label="Nueva contraseña"
            type="password"
            value={passwordData.newPassword}
            onChange={(value) => setPasswordData({ ...passwordData, newPassword: value })}
            placeholder="••••••••"
            autoComplete="new-password"
            required
            helpText="ℹ️ Mínimo 8 caracteres, una mayúscula y un número"
            error={fieldErrors.newPassword}
          />

          <ProfileField
            icon="🔒"
            label="Confirmar nueva contraseña"
            type="password"
            value={passwordData.confirmPassword}
            onChange={(value) => setPasswordData({ ...passwordData, confirmPassword: value })}
            placeholder="••••••••"
            autoComplete="new-password"
            required
            error={fieldErrors.confirmPassword}
          />

          <Button
            type="submit"
            disabled={savingPassword}
            className="bg-[#FF6B81] hover:bg-[#FF6B81]/80 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {savingPassword ? "Actualizando..." : "🔄 Actualizar contraseña"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}