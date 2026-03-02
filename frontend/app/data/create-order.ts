export const createOrder = async ({
  product_id,
  quantity,
}: {
  product_id: number;
  quantity: number;
}) => {
  const res = await fetch("http://127.0.0.1:8000/orders", {
    method: "POST",
    body: JSON.stringify({
      product_id,
      quantity,
    }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await res.json();
};
