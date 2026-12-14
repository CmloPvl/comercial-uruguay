// 📁 frontend/src/App.tsx

/**
 * 📌 APP - RUTAS PRINCIPALES
 * 
 * Configuración de todas las rutas de la aplicación.
 * 
 * ✅ Estructura:
 * - Rutas públicas (acceso sin autenticación)
 * - Rutas protegidas (requieren inicio de sesión)
 * - Rutas de administración (requieren rol ADMIN) con AdminLayout
 * - Ruta 404 (NotFound)
 * 
 * ✅ Buenas prácticas:
 * - Separación clara de rutas por tipo
 * - Protección de rutas con ProtectedRoute
 * - AdminLayout para todas las páginas admin
 * - Toaster global para notificaciones
 * - Comentarios explicativos por sección
 * 
 * 🆕 Ruta /preguntas-frecuentes agregada
 * 🆕 /retiro redirige a /envios-y-retiros?tab=retiro (backward compatible)
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'react-hot-toast';

// =============================================
// 📄 PÁGINAS PÚBLICAS
// =============================================
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import ProductoDetalle from "./pages/ProductoDetalle";
import Ofertas from "./pages/Ofertas";
import Terminos from './pages/Terminos';
import Privacidad from './pages/Privacidad';
import Nosotros from './pages/Nosotros';
import Contacto from './pages/Contacto';
import PreguntasFrecuentes from './pages/PreguntasFrecuentes';  // 🆕
import EnviosYRetiros from "./pages/EnviosYRetiros";
import NotFound from './pages/NotFound';

// =============================================
// 🔐 PÁGINAS DE AUTENTICACIÓN
// =============================================
import Login from "./pages/auth/Login";
import Registro from "./pages/auth/Registro";
import RecuperarContrasena from "./pages/auth/RecuperarContrasena";
import ResetPassword from "./pages/auth/ResetPassword";

// =============================================
// 👤 PÁGINAS DE USUARIO (requieren autenticación)
// =============================================
import Perfil from "./pages/Perfil";
import Carrito from "./pages/Carrito";
import Favoritos from "./pages/Favoritos";
import MisPedidos from './pages/MisPedidos';

// =============================================
// 👑 PÁGINAS DE ADMINISTRACIÓN (requieren rol ADMIN)
// =============================================
import AdminDashboard from './pages/admin/Dashboard';
import AdminProductos from './pages/admin/AdminProductos';
import AdminCategorias from './pages/admin/AdminCategorias';
import AdminPedidos from './pages/admin/Pedidos';
import AdminUsuarios from './pages/admin/Usuarios';
import CrearPublicacion from "./pages/admin/CrearPublicacion";
import EditarPublicacion from "./pages/admin/EditarPublicacion";

// =============================================
// 🛡️ COMPONENTES DE PROTECCIÓN Y LAYOUT
// =============================================
import ProtectedRoute from './components/common/ProtectedRoute';
import AdminLayout from './components/layout/AdminLayout';

// =============================================
// 🚀 APP
// =============================================
function App() {
  return (
    <BrowserRouter>
      {/* =============================================
      🔔 TOASTER - Notificaciones globales
      ============================================= */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 2000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '12px',
            padding: '16px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          },
          success: {
            duration: 2000,
            iconTheme: {
              primary: '#4ade80',
              secondary: '#fff',
            },
          },
          error: {
            duration: 3000,
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* =============================================
      🗺️ RUTAS
      ============================================= */}
      <Routes>
        {/* =============================================
        📄 RUTAS PÚBLICAS
        ============================================= */}
        
        {/* Página principal */}
        <Route path="/" element={<Home />} />
        
        {/* Autenticación */}
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/recuperar" element={<RecuperarContrasena />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        
        {/* Tienda */}
        <Route path="/productos" element={<Productos />} />
        <Route path="/producto/:id" element={<ProductoDetalle />} />
        <Route path="/ofertas" element={<Ofertas />} />
        
        {/* Información */}
        <Route path="/terminos" element={<Terminos />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />  {/* 🆕 */}
        
        {/* Envíos y Retiros - página unificada con tabs */}
        <Route path="/envios-y-retiros" element={<EnviosYRetiros />} />
        
        {/* /retiro redirige a la página unificada con tabs (backward compatible) */}
        <Route
          path="/retiro"
          element={<Navigate to="/envios-y-retiros?tab=retiro" replace />}
        />

        {/* =============================================
        👤 RUTAS PROTEGIDAS (requieren autenticación)
        ============================================= */}
        
        <Route path="/perfil" element={
          <ProtectedRoute>
            <Perfil />
          </ProtectedRoute>
        } />
        
        <Route path="/carrito" element={
          <ProtectedRoute>
            <Carrito />
          </ProtectedRoute>
        } />
        
        <Route path="/favoritos" element={
          <ProtectedRoute>
            <Favoritos />
          </ProtectedRoute>
        } />
        
        <Route path="/mis-pedidos" element={
          <ProtectedRoute>
            <MisPedidos />
          </ProtectedRoute>
        } />

        {/* =============================================
        👑 RUTAS DE ADMINISTRACIÓN (requieren rol ADMIN)
        ============================================= */}
        
        {/* 📊 Dashboard - Panel principal del administrador */}
        <Route path="/admin" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout title="Dashboard">
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        } />
        
        {/* 📦 Productos - Gestión de productos */}
        <Route path="/admin/productos" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout title="Productos">
              <AdminProductos />
            </AdminLayout>
          </ProtectedRoute>
        } />
        
        {/* ✏️ Editar Producto - Formulario de edición */}
        <Route path="/admin/productos/:id/editar" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout title="Editar Producto">
              <EditarPublicacion />
            </AdminLayout>
          </ProtectedRoute>
        } />
        
        {/* 📂 Categorías - Gestión de categorías */}
        <Route path="/admin/categorias" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout title="Categorías">
              <AdminCategorias />
            </AdminLayout>
          </ProtectedRoute>
        } />
        
        {/* 📦 Pedidos - Gestión de pedidos */}
        <Route path="/admin/pedidos" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout title="Pedidos">
              <AdminPedidos />
            </AdminLayout>
          </ProtectedRoute>
        } />
        
        {/* 👥 Usuarios - Gestión de usuarios */}
        <Route path="/admin/usuarios" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout title="Usuarios">
              <AdminUsuarios />
            </AdminLayout>
          </ProtectedRoute>
        } />
        
        {/* ✨ Crear Publicación - Crear nuevo producto */}
        <Route path="/crear-publicacion" element={
          <ProtectedRoute requireAdmin>
            <AdminLayout title="Crear Producto">
              <CrearPublicacion />
            </AdminLayout>
          </ProtectedRoute>
        } />

        {/* =============================================
        ❌ RUTA 404 - No encontrada
        ============================================= */}
        <Route path="*" element={<NotFound />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;