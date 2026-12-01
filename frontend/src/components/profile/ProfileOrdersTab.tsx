// 📁 frontend/src/components/profile/ProfileOrdersTab.tsx

/**
 * 📌 PROFILE ORDERS TAB
 * 
 * Pestaña de pedidos del perfil.
 * 
 * ✅ Buenas prácticas:
 * - Componente presentacional (solo UI)
 * - Usa OrderCard (card reutilizable)
 * - Maneja loading, error y vacío
 */

import { Link } from "react-router-dom";
import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { OrderCard } from "./OrderCard";
import type { Order } from "../../services/orderService";

interface ProfileOrdersTabProps {
  orders: Order[];
  loadingOrders: boolean;
  ordersError: string | null;
  onRetry: () => void;
}

export function ProfileOrdersTab({
  orders,
  loadingOrders,
  ordersError,
  onRetry,
}: ProfileOrdersTabProps) {
  return (
    <Card className="border-2 border-[#7D5FFF] shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#603060]">📦 Mis Pedidos</h2>
            <p className="text-[#6A757C] text-sm">Historial de tus compras</p>
          </div>
          {orders.length > 0 && (
            <Badge className="bg-[#00D2D3] text-white">
              {orders.length} pedidos
            </Badge>
          )}
        </div>

        {loadingOrders ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : ordersError ? (
          <div className="text-center py-12">
            <p className="text-6xl mb-4">⚠️</p>
            <p className="text-[#FF6B81] font-medium text-lg">{ordersError}</p>
            <button
              onClick={onRetry}
              className="mt-4 text-[#7D5FFF] hover:underline font-medium"
            >
              🔄 Reintentar
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-6xl mb-4">📭</p>
            <p className="text-[#6A757C] font-medium text-lg">No tienes pedidos aún</p>
            <p className="text-sm text-[#6A757C] mt-1">Realiza tu primera compra en la tienda.</p>
            <Link to="/productos" className="mt-4 inline-block text-[#7D5FFF] hover:underline font-medium">
              Ir a la tienda →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}