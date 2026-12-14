// 📁 frontend/src/components/profile/OrderCard.tsx

/**
 * 📌 ORDER CARD
 *
 * Card individual de un pedido (para el tab de pedidos del perfil).
 *
 * ✅ Buenas prácticas:
 * - Componente presentacional (solo UI)
 * - Recibe el pedido por props
 * - Reutiliza utilidades de perfilUtils
 *
 * 🆕 Sin link al detalle de pedido:
 * - Antes tenía un <Link to="/pedido/:id"> y botón "Ver detalles →".
 * - Esa ruta no existe → se eliminó para no generar 404.
 * - Cuando se implemente el detalle de pedido, se vuelve a agregar.
 */

import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { formatDate, getOrderStatus } from "../../utils/perfilUtils";
import type { Order } from "../../services/orderService";

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const status = getOrderStatus(order.status);

  return (
    <Card className="border-2 border-gray-200 transition-all hover:shadow-md">
      <CardContent className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        {/* Info del pedido */}
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            <p className="font-bold text-[#603060]">{order.orderNumber}</p>
            <Badge className={status.className}>
              {status.icon} {status.label}
            </Badge>
          </div>
          <p className="text-sm text-[#6A757C] mt-1">
            {order.items?.length || 0} productos · {formatDate(order.createdAt)}
          </p>
        </div>

        {/* Total */}
        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
          <p className="font-bold text-[#7D5FFF] text-lg">
            ${order.total.toLocaleString("es-CL")}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}