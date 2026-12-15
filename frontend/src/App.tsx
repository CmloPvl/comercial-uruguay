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
 * 
 * ⚡ Code-splitting (React.lazy + Suspense):
 * - Eager (primera carga): Home, Productos, Login, Registro, NotFound.
 * - Lazy (se cargan al navegar): Admin, ProductoDetalle, Carrito, Perfil,
 *   Favoritos, MisPedidos, Ofertas, páginas legales, info, etc.
 * - Fallback: <LoadingSpinner /> mientras se carga el chunk.
 */

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";
import { Toaster } from 'react-hot-toast';
import LoadingSpinner from './components/common/LoadingSpinner';

// =============================================
// 📄 PÁGINAS PÚBLICAS (eager: primera carga)
// =============================================
import Home from "./pages/Home";
import Productos from "./pages/Productos";
import NotFound from './pages/NotFound';

// =============================================
// 🔐 PÁGINAS DE AUTENTICACIÓN (eager: primera carga)
// =============================================
import Login from "./pages/auth/Login";
import Registro from "./pages/auth/Registro";

// =============================================
// 📄 PÁGINAS PÚBLICAS (lazy: se cargan al navegar)
// =============================================
const ProductoDetalle = lazy(() => import("./pages/ProductoDetalle"));
const Ofertas = lazy(() => import("./pages/Ofertas"));
const Terminos = lazy(() => import('./pages/Terminos'));
const Privacidad = lazy(() => import('./pages/Privacidad'));
const Nosotros = lazy(() => import('./pages/Nosotros'));
const Contacto = lazy(() => import('./pages/Contacto'));
const PreguntasFrecuentes = lazy(() => import('./pages/PreguntasFrecuentes'));
const EnviosYRetiros = lazy(() => import("./pages/EnviosYRetiros"));

// =============================================
// 🔐 PÁGINAS DE AUTH (lazy)
// =============================================
const RecuperarContrasena = lazy(() => import("./pages/auth/RecuperarContrasena"));
const ResetPassword = lazy(() => import("./pages/auth/ResetPassword"));

// =============================================
// 👤 PÁGINAS DE USUARIO (lazy: requieren autenticación)
// =============================================
const Perfil = lazy(() => import("./pages/Perfil"));
const Carrito = lazy(() => import("./pages/Carrito"));
const Favoritos = lazy(() => import("./pages/Favoritos"));
const MisPedidos = lazy(() => import('./pages/MisPedidos'));

// =============================================
// 👑 PÁGINAS DE ADMINISTRACIÓN (lazy: requieren rol ADMIN)
// =============================================
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const AdminProductos = lazy(() => import('./pages/admin/AdminProductos'));
const AdminCategorias = lazy(() => import('./pages/admin/AdminCategorias'));
const AdminPedidos = lazy(() => import('./pages/admin/Pedidos'));
const AdminUsuarios = lazy(() => import('./pages/admin/Usuarios'));
const CrearPublicacion = lazy(() => import("./pages/admin/CrearPublicacion"));
const EditarPublicacion = lazy(() => import("./pages/admin/EditarPublicacion"));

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
      ⚡ SUSPENSE GLOBAL - Fallback para rutas lazy
      ============================================= */}
      <Suspense
        fallback={
          <div className="min-h-[70vh] flex items-center justify-center">
            <LoadingSpinner size="md" text="Cargando..." />
          </div>
        }
      >
        {/* =============================================
        🗺️ RUTAS
        ============================================= */}
        <Routes>
          {/* =============================================
          📄 RUTAS PÚBLICAS
          ============================================= */}
          
          {/* Página principal (eager) */}
          <Route path="/" element={<Home />} />
          
          {/* Autenticación (eager: Login/Registro; lazy: recuperar/reset) */}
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
          <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
          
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
      </Suspense>
    </BrowserRouter>
  );
}

export default App;