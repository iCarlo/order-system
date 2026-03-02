const BULK_DISCOUNT_THRESHOLD = 10;
const BULK_DISCOUNT_RATE = 0.1;

const TAX_RATES: Record<string, number> = {
  Electronics: 0.15,
  Office: 0.05,
  Food: 0.1,
};

export function calculateOrderSummary(
  category: string,
  unitPrice: number,
  quantity: number,
) {
  let subtotal = unitPrice * quantity;

  if (quantity > BULK_DISCOUNT_THRESHOLD) {
    subtotal *= 1 - BULK_DISCOUNT_RATE;
  }

  const taxRate = TAX_RATES[category] ?? 0;
  const discount =
    quantity > BULK_DISCOUNT_THRESHOLD ? subtotal * BULK_DISCOUNT_RATE : 0;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;
  return { subtotal, tax, total, discount };
}
