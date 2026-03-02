import { getQueryClient } from "@/utils/get-query-client";
import OrderHistory from "../components/order-history";
import { getOrders } from "../data/get-orders";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { OrderForm } from "../components/order-form";
import { getProducts } from "../data/getProducts";

const OrdersPage = () => {
  const queryClient = getQueryClient();

  queryClient.prefetchQuery({
    queryKey: ["orders"],
    queryFn: getOrders,
  });

  queryClient.prefetchQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">
            Order Management
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Select a product, configure your order, and review the live summary.
          </p>
        </div>
        <HydrationBoundary state={dehydrate(queryClient)}>
          <OrderForm />
          <OrderHistory />
        </HydrationBoundary>
      </div>
    </main>
  );
};

export default OrdersPage;
