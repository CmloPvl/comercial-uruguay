// 📁 frontend/src/pages/Perfil.tsx

/**
 * 📌 PÁGINA: PERFIL DE USUARIO
 * 
 * Página de perfil del usuario con pestañas.
 * Conecta la lógica (usePerfil) con los componentes de UI.
 * 
 * ✅ Buenas prácticas:
 * - Separación de lógica y diseño
 * - Componentes reutilizables en components/profile/
 * - Página delgada (~60 líneas)
 * 
 * 🆕 Sesión 2:
 * - Dividido en ProfileSidebar, ProfileDataTab, ProfileSecurityTab, ProfileOrdersTab, OrderCard, ProfileField
 */

import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { usePerfil } from "../hooks/usePerfil";
import { ProfileSidebar } from "../components/profile/ProfileSidebar";
import { ProfileDataTab } from "../components/profile/ProfileDataTab";
import { ProfileSecurityTab } from "../components/profile/ProfileSecurityTab";
import { ProfileOrdersTab } from "../components/profile/ProfileOrdersTab";

// =============================================
// 🎯 COMPONENTE PRINCIPAL
// =============================================

export default function Perfil() {
  const {
    user,
    logout,
    savingProfile,
    savingPassword,
    loadingProfile,
    loadingOrders,
    ordersError,
    orders,
    formData,
    setFormData,
    passwordData,
    setPasswordData,
    handleSave,
    handlePasswordChange,
    loadOrders,
    isDirty,
    profileFieldErrors,
    passwordFieldErrors,
  } = usePerfil();

  // =============================================
  // 🔒 NO AUTENTICADO
  // =============================================
  if (!user) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-[#303030]">No has iniciado sesión</h2>
          <Link to="/login" className="mt-4 bg-[#7D5FFF] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#603060] transition">
            Ir a Login
          </Link>
        </div>
      </Layout>
    );
  }

  // =============================================
  // 🔄 ESTADO DE CARGA
  // =============================================
  if (loadingProfile) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#7D5FFF] mx-auto"></div>
            <p className="text-[#6A757C] mt-4">Cargando tu perfil...</p>
          </div>
        </div>
      </Layout>
    );
  }

  // =============================================
  // 🖥️ RENDER PRINCIPAL
  // =============================================
  return (
    <Layout>
      {/* ====== BREADCRUMB ====== */}
      <div className="bg-[#FFD93D]/20 py-3 px-4 border-b-2 border-[#00D2D3]">
        <div className="max-w-6xl mx-auto">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/" className="text-[#603060] hover:text-[#00D2D3]">
                  Inicio
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-[#00D2D3]" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-[#00D2D3] font-bold">
                  Mi Perfil
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* ====== CONTENIDO ====== */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-8">
          <ProfileSidebar user={user} onLogout={logout} />

          <div className="flex-1">
            <Tabs defaultValue="datos" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="datos">📋 Mis datos</TabsTrigger>
                <TabsTrigger value="seguridad">🔐 Seguridad</TabsTrigger>
                <TabsTrigger value="pedidos">📦 Mis pedidos ({orders.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="datos">
                <ProfileDataTab
                  user={user}
                  formData={formData}
                  setFormData={setFormData}
                  savingProfile={savingProfile}
                  isDirty={isDirty}
                  fieldErrors={profileFieldErrors}
                  onSave={handleSave}
                />
              </TabsContent>

              <TabsContent value="seguridad">
                <ProfileSecurityTab
                  passwordData={passwordData}
                  setPasswordData={setPasswordData}
                  savingPassword={savingPassword}
                  fieldErrors={passwordFieldErrors}
                  onSubmit={handlePasswordChange}
                />
              </TabsContent>

              <TabsContent value="pedidos">
                <ProfileOrdersTab
                  orders={orders}
                  loadingOrders={loadingOrders}
                  ordersError={ordersError}
                  onRetry={loadOrders}
                />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
}