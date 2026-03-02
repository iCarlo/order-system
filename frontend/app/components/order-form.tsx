"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Product } from "../types/product";
import { getProducts } from "../data/getProducts";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Package,
  ShoppingCart,
  Tag,
} from "lucide-react";
import { fmt } from "@/utils/currency-formatter";
import { createOrder } from "../data/create-order";
import { calculateOrderSummary } from "@/utils/calculate-order-summary";

export const OrderForm = () => {
  const queryClient = useQueryClient();

  const { data: products } = useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: getProducts,
    staleTime: 1000 * 60 * 10, // 1 minute
  });

  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const selectedProduct = products?.find((p) => p.id.toString() === productId);

  const summary = useMemo(() => {
    if (!selectedProduct || quantity < 1) return null;
    return calculateOrderSummary(
      selectedProduct.category,
      selectedProduct.base_price,
      quantity,
    );
  }, [selectedProduct, quantity]);

  const mutation = useMutation<
    unknown,
    unknown,
    { product_id: number; quantity: number }
  >({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      setSubmitted(true);
      setTimeout(() => {
        setProductId("");
        setQuantity(1);
        setSubmitted(false);
      }, 2000);
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedProduct) return;
    mutation.mutate({
      product_id: selectedProduct.id,
      quantity,
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <ShoppingCart className="text-indigo-600" size={20} />
          <h2 className="font-semibold text-slate-800 text-lg">New Order</h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Product */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Product
            </label>
            <select
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            >
              <option value="">Select a product…</option>
              {products?.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} — {fmt(p.base_price)}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Quantity
            </label>
            <input
              type="number"
              min={1}
              max={999}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              required
              className="w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
            />
          </div>

          {mutation.isError && (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 rounded-lg px-3 py-2">
              <AlertCircle size={14} />
              <span>Failed to submit order. Please try again.</span>
            </div>
          )}

          <button
            type="submit"
            disabled={!productId || mutation.isPending || submitted}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-medium rounded-lg py-2.5 text-sm transition flex items-center justify-center gap-2"
          >
            {submitted ? (
              <>
                <CheckCircle2 size={16} />
                Order Placed!
              </>
            ) : mutation.isPending ? (
              "Placing Order…"
            ) : (
              "Place Order"
            )}
          </button>
        </form>
      </div>

      {/* Real-time Order Summary */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Package className="text-indigo-600" size={20} />
          <h2 className="font-semibold text-slate-800 text-lg">
            Order Summary
          </h2>
        </div>

        {!summary ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-400 text-sm">
            <ShoppingCart size={32} className="mb-3 opacity-30" />
            <p>Select a product to see your summary</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Product Info */}
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="font-medium text-slate-800 text-sm">
                {selectedProduct?.name}
              </p>
              <p className="text-slate-500 text-xs mt-0.5">
                {fmt(selectedProduct!.base_price)} × {quantity} unit
                {quantity !== 1 ? "s" : ""}
              </p>
            </div>

            {/* Breakdown */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span>{fmt(summary.subtotal)}</span>
              </div>

              {summary.discount > 0 && (
                <div className="flex justify-between text-sm text-emerald-600">
                  <span className="flex items-center gap-1">
                    <Tag size={12} />
                    Discount ({summary.discount})
                  </span>
                  <span>−{fmt(summary.discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-sm text-slate-600">
                <span>Tax (8%)</span>
                <span>{fmt(summary.tax)}</span>
              </div>

              <div className="border-t border-slate-200 pt-2.5 flex justify-between font-semibold text-slate-900">
                <span>Total</span>
                <span className="text-indigo-600 text-lg">
                  {fmt(summary.total)}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 text-center pt-1">
              Summary updates in real-time before you submit
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
