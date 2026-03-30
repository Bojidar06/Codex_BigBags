import { clearCart, getCartDetailed } from "./cart.js";
import { formatPrice, storeInfo } from "./data.js";
import { t } from "./i18n.js";

const form = document.querySelector("[data-checkout-form]");
const listEl = document.querySelector("[data-checkout-lines]");
const totalEl = document.querySelector("[data-checkout-total]");

const renderSummary = () => {
  const { lines, subtotal } = getCartDetailed();
  const shipping = subtotal >= 180 || subtotal === 0 ? 0 : 12;
  const total = subtotal + shipping;

  if (listEl) {
    listEl.innerHTML = lines.length
      ? lines
          .map(
            (line) =>
              `<li>${line.qty} x ${line.product.name} <strong>${formatPrice(line.lineTotal)}</strong></li>`
          )
          .join("")
      : `<li>${t("checkout.emptyCart")}</li>`;
  }

  if (totalEl) {
    totalEl.textContent = formatPrice(total);
  }

  return { lines, total };
};

const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const { lines, total } = renderSummary();

    if (!lines.length) {
      alert(t("checkout.emptyCart"));
      return;
    }

    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const address = String(data.get("address") || "").trim();
    const city = String(data.get("city") || "").trim();
    const zip = String(data.get("zip") || "").trim();

    if (!fullName || !email || !phone || !address || !city || !zip) {
      alert(t("checkout.fillRequired"));
      return;
    }

    if (!isEmail(email)) {
      alert(t("checkout.invalidEmail"));
      return;
    }

    const orderId = `BB-${Date.now().toString().slice(-8)}`;

    const order = {
      orderId,
      createdAt: new Date().toISOString(),
      customer: { fullName, email, phone, address, city, zip },
      pickupStore: storeInfo.address,
      lines,
      total
    };

    localStorage.setItem("bigbags-last-order", JSON.stringify(order));
    clearCart();
    window.location.href = `order-success.html?order=${orderId}`;
  });

  renderSummary();
}
