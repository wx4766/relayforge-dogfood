export function submit(cart) {
  if (!cart) throw new Error("cart required");
  if (!Array.isArray(cart.items)) return 0;
  return cart.items.reduce((total, item) => total + (Number(item.quantity) || 0), 0);
}
