"use client";

import { useQuery } from "@tanstack/react-query";
import { getOrders } from "../data/get-orders";
import { Order } from "../types/order";
import { fmt } from "@/utils/currency-formatter";

const OrderHistory = () => {
  const {
    data: orders,
    isLoading,
    isError,
  } = useQuery<Order[]>({
    queryKey: ["orders"],
    queryFn: getOrders,
    staleTime: 1000 * 60, // 1 minute
  });

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mt-8">
      <h2 className="font-semibold text-slate-800 text-lg mb-5">
        Order History
      </h2>

      {isLoading && (
        <div className="text-center py-8 text-slate-400 text-sm">
          Loading orders…
        </div>
      )}

      {isError && (
        <div className="text-center py-8 text-red-500 text-sm">
          Failed to load orders.
        </div>
      )}

      {orders && orders.length === 0 && (
        <div className="text-center py-8 text-slate-400 text-sm">
          No orders yet. Place your first order above!
        </div>
      )}

      {orders && orders.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100">
                {[
                  "Order Id",
                  "Product Id",
                  "Qty",
                  "Sub Total",
                  "Tax",
                  "Total Price",
                  "Status",
                ].map((h) => (
                  <th
                    key={h}
                    className="text-left text-xs font-medium text-slate-500 uppercase tracking-wide pb-3 pr-4"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order: Order, i: number) => (
                <tr
                  key={order.id}
                  className={`border-b border-slate-50 ${i % 2 === 0 ? "" : "bg-slate-50/50"}`}
                >
                  <td className="py-3 pr-4 font-medium text-slate-800">
                    {order.id}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">
                    {order.product_id}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{order.quantity}</td>
                  <td className="py-3 pr-4 text-slate-600">
                    {fmt(order.subtotal)}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{fmt(order.tax)}</td>
                  <td className="py-3 pr-4 font-semibold text-indigo-600">
                    {fmt(order.total_price)}
                  </td>
                  <td className="py-3 pr-4 text-slate-600">{order.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
