export const getProducts = async () => {
  const res = await fetch("http://127.0.0.1:8000/products", {
    headers: {
      "Content-Type": "application/json",
    },
  });

  return await res.json();
};
