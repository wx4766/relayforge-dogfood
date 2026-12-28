export function submit(cart) {
  if (!cart) throw new Error("cart required");
  return cart.items.length;
}
