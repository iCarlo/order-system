export const getOrders = async () => {
  const res = await fetch("http://127.0.0.1:8000/orders", {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await res.json();
};
