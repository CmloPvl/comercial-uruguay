// 📁 frontend/src/components/profile/ProfileSidebar.tsx

/**
 * 📌 PROFILE SIDEBAR
 * 
 * Sidebar del perfil con avatar, nombre, email y cerrar sesión.
 * 
 * ✅ Buenas prácticas:
 * - Componente presentacional (solo UI)
 * - Recibe datos y funciones por props
 * - Reutiliza utilidades de perfilUtils
 */

import { Card, CardContent } from "../ui/card";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { getInitials, getAvatarColor } from "../../utils/perfilUtils";
import type { User } from "../../types";

interface ProfileSidebarProps {
  user: User;
  onLogout: () => void;
}

export function ProfileSidebar({ user, onLogout }: ProfileSidebarProps) {
  return (
    <div className="md:w-64 flex-shrink-0">
      <Card className="border-2 border-[#7D5FFF] shadow-lg sticky top-4">
        <CardContent className="p-6">
          <div className="text-center mb-6">
            <Avatar className="w-20 h-20 mx-auto ring-4 ring-[#7D5FFF]/20">
              <AvatarFallback
                className={`${getAvatarColor(user.fullName || "User")} text-white text-3xl font-bold`}
              >
                {getInitials(user.fullName || "Usuario")}
              </AvatarFallback>
            </Avatar>
            <h3 className="font-bold text-[#303030] mt-2">{user.fullName}</h3>
            <p className="text-sm text-[#6A757C]">{user.email}</p>
          </div>

          <nav className="space-y-1">
            <button
              onClick={onLogout}
              className="w-full text-left px-3 py-2 rounded-lg text-[#FF6B81] hover:bg-[#FF6B81]/10 transition font-bold"
            >
              🚪 Cerrar sesión
            </button>
          </nav>
        </CardContent>
      </Card>
    </div>
  );
}