import { byId } from "./data.js";

const CART_KEY = "bigbags-cart-v1";

const emitUpdate = () => {
  window.dispatchEvent(new CustomEvent("cart:updated"));
};

const readRaw = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.id && Number(item.qty) > 0);
  } catch {
    return [];
  }
};

const writeRaw = (items) => {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  emitUpdate();
};

export const getCart = () => readRaw();

export const getCartCount = () => readRaw().reduce((acc, item) => acc + item.qty, 0);

export const getCartDetailed = () => {
  const lines = readRaw()
    .map((item) => {
      const product = byId(item.id);
      if (!product) return null;
      return {
        ...item,
        product,
        lineTotal: product.price * item.qty
      };
    })
    .filter(Boolean);

  const subtotal = lines.reduce((acc, line) => acc + line.lineTotal, 0);
  return { lines, subtotal };
};

export const addToCart = (productId, qty = 1) => {
  const items = readRaw();
  const existing = items.find((i) => i.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    items.push({ id: productId, qty });
  }
  writeRaw(items);
};

export const removeFromCart = (productId) => {
  const items = readRaw().filter((item) => item.id !== productId);
  writeRaw(items);
};

export const updateQty = (productId, qty) => {
  const nextQty = Number(qty);
  if (!Number.isFinite(nextQty) || nextQty < 1) {
    removeFromCart(productId);
    return;
  }

  const items = readRaw().map((item) => {
    if (item.id !== productId) return item;
    return { ...item, qty: Math.min(99, Math.floor(nextQty)) };
  });

  writeRaw(items);
};

export const clearCart = () => {
  localStorage.removeItem(CART_KEY);
  emitUpdate();
};
